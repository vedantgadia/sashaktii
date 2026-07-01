import { corsHeaders, json, isValidEmail, isRateLimited, clientIp } from "../_shared/cors.ts";
import { getRazorpayKeys, createRazorpayOrder } from "../_shared/razorpay.ts";
import { serviceClient } from "../_shared/fulfil.ts";
import { PAID_PRODUCTS } from "../_shared/products.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    if (isRateLimited(clientIp(req), 15)) {
      return json({ error: "Too many requests. Please try again later." }, 429);
    }

    const { productSlug, name, email, phone } = await req.json();

    const product = PAID_PRODUCTS[productSlug];
    if (!product) return json({ error: "Unknown product" }, 400);
    if (!email || typeof email !== "string" || !isValidEmail(email)) {
      return json({ error: "A valid email is required" }, 400);
    }
    if (name && (typeof name !== "string" || name.length > 200)) {
      return json({ error: "Invalid name" }, 400);
    }

    const { keyId, keySecret } = getRazorpayKeys();

    // Amount is taken from the server-side map, never from the client.
    const order = await createRazorpayOrder({
      amount: product.amount,
      keyId,
      keySecret,
      receipt: `sf_${productSlug}_${Date.now()}`.slice(0, 40),
      notes: { productSlug, email: String(email).trim() },
    });

    const db = serviceClient();
    const { error: dbError } = await db.from("purchases").insert({
      product_slug: productSlug,
      product_title: product.title,
      amount: product.amount,
      currency: "INR",
      razorpay_order_id: order.id,
      status: "created",
      buyer_name: name ? String(name).trim() : null,
      buyer_email: String(email).trim(),
      buyer_phone: phone ? String(phone).trim() : null,
    });
    if (dbError) {
      console.error("purchases insert failed", dbError.message);
      return json({ error: "Could not start checkout" }, 500);
    }

    return json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId });
  } catch (e) {
    console.error("create-order error", e);
    return json({ error: "An unexpected error occurred" }, 500);
  }
});
