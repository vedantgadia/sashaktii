import { corsHeaders, json, isRateLimited, clientIp } from "../_shared/cors.ts";
import { getRazorpayKeys, verifyPaymentSignature } from "../_shared/razorpay.ts";
import { serviceClient, signProductFiles, sendPurchaseEmail, sendCallConfirmationEmail } from "../_shared/fulfil.ts";
import { PAID_PRODUCTS } from "../_shared/products.ts";

const SITE_URL = "https://sashaktii.lovable.app";

const ON_PAGE_EXPIRY = 60 * 60; // 1 hour signed URLs for the browser
const EMAIL_EXPIRY = 7 * 24 * 60 * 60; // 7 days signed URLs for the email

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    if (isRateLimited(clientIp(req), 20)) {
      return json({ error: "Too many requests. Please try again later." }, 429);
    }

    const { orderId, paymentId, signature } = await req.json();
    if (!orderId || !paymentId || !signature) {
      return json({ error: "Missing payment fields" }, 400);
    }

    const { keySecret } = getRazorpayKeys();
    const valid = await verifyPaymentSignature(orderId, paymentId, signature, keySecret);
    if (!valid) {
      return json({ error: "Payment verification failed" }, 400);
    }

    const db = serviceClient();
    const { data: purchase, error: fetchErr } = await db
      .from("purchases")
      .select("*")
      .eq("razorpay_order_id", orderId)
      .maybeSingle();
    if (fetchErr || !purchase) {
      console.error("purchase lookup failed", fetchErr?.message);
      return json({ error: "Order not found" }, 404);
    }

    // Mark paid (idempotent: safe if the webhook already flipped it).
    await db
      .from("purchases")
      .update({ status: "paid", razorpay_payment_id: paymentId, paid_at: new Date().toISOString() })
      .eq("razorpay_order_id", orderId);

    const product = PAID_PRODUCTS[purchase.product_slug];
    if (!product) return json({ error: "Unknown product" }, 400);

    // Call bookings have no files: confirm the payment and unlock Calendly.
    if (product.isCall || product.files.length === 0) {
      try {
        await sendCallConfirmationEmail({
          name: purchase.buyer_name ?? "",
          email: purchase.buyer_email,
          bookingUrl: product.bookingUrl ?? `${SITE_URL}/positive-cycle-plan`,
          productTitle: product.title,
          amountInr: product.amount / 100,
          refundNote: product.refundNote,
        });
      } catch (mailErr) {
        console.error("call email failed", mailErr);
      }
      return json({ booking: true, productTitle: product.title });
    }

    const pageFiles = await signProductFiles(db, product.files, ON_PAGE_EXPIRY);

    // Email is best-effort; never block the download unlock on it.
    try {
      const emailFiles = await signProductFiles(db, product.files, EMAIL_EXPIRY);
      await sendPurchaseEmail({
        name: purchase.buyer_name ?? "",
        email: purchase.buyer_email,
        productSlug: purchase.product_slug,
        files: emailFiles,
      });
    } catch (mailErr) {
      console.error("purchase email failed", mailErr);
    }

    return json({ files: pageFiles, productTitle: product.title });
  } catch (e) {
    console.error("verify-payment error", e);
    return json({ error: "An unexpected error occurred" }, 500);
  }
});
