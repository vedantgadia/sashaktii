import { json } from "../_shared/cors.ts";
import { verifyWebhookSignature } from "../_shared/razorpay.ts";
import { serviceClient } from "../_shared/fulfil.ts";

// Reliability backstop: if the buyer closes the tab before verify-payment runs,
// Razorpay still tells us the outcome here and we settle the purchase.
Deno.serve(async (req) => {
  try {
    const secret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET");
    if (!secret) {
      console.error("RAZORPAY_WEBHOOK_SECRET not configured");
      return json({ error: "Not configured" }, 503);
    }

    const signature = req.headers.get("x-razorpay-signature") ?? "";
    const rawBody = await req.text();
    const valid = await verifyWebhookSignature(rawBody, signature, secret);
    if (!valid) return json({ error: "Invalid signature" }, 401);

    const event = JSON.parse(rawBody);
    const db = serviceClient();

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const payment = event.payload?.payment?.entity;
      const orderId = payment?.order_id;
      if (orderId) {
        await db
          .from("purchases")
          .update({
            status: "paid",
            razorpay_payment_id: payment?.id ?? null,
            paid_at: new Date().toISOString(),
          })
          .eq("razorpay_order_id", orderId)
          .neq("status", "paid"); // idempotent
      }
    } else if (event.event === "payment.failed") {
      const payment = event.payload?.payment?.entity;
      const orderId = payment?.order_id;
      if (orderId) {
        await db
          .from("purchases")
          .update({ status: "failed", razorpay_payment_id: payment?.id ?? null })
          .eq("razorpay_order_id", orderId)
          .eq("status", "created");
      }
    }

    return json({ received: true });
  } catch (e) {
    console.error("webhook error", e);
    return json({ error: "An unexpected error occurred" }, 500);
  }
});
