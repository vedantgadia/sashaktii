import { corsHeaders, json, isValidEmail, isRateLimited, clientIp } from "../_shared/cors.ts";
import { serviceClient, signProductFiles, sendPurchaseEmail } from "../_shared/fulfil.ts";
import { PAID_PRODUCTS } from "../_shared/products.ts";

const EMAIL_EXPIRY = 7 * 24 * 60 * 60; // 7 days

// "Already purchased? Get my links again" flow.
// Deliberately returns only success/failure, never the URLs, so knowing
// someone's email is not enough to pull their files in the browser.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    if (isRateLimited(clientIp(req), 5)) {
      return json({ error: "Too many requests. Please try again later." }, 429);
    }

    const { email, productSlug } = await req.json();
    if (!email || typeof email !== "string" || !isValidEmail(email)) {
      return json({ error: "A valid email is required" }, 400);
    }

    const db = serviceClient();
    let query = db
      .from("purchases")
      .select("product_slug, buyer_name")
      .eq("buyer_email", String(email).trim())
      .eq("status", "paid");
    if (productSlug && PAID_PRODUCTS[productSlug]) {
      query = query.eq("product_slug", productSlug);
    }
    const { data: purchases, error } = await query;

    // Always respond success (don't reveal whether the email has purchases).
    if (error || !purchases || purchases.length === 0) {
      return json({ success: true });
    }

    // De-dupe slugs, email fresh links per product.
    const slugs = [...new Set(purchases.map((p) => p.product_slug))];
    const name = purchases[0].buyer_name ?? "";

    for (const slug of slugs) {
      const product = PAID_PRODUCTS[slug];
      if (!product) continue;
      try {
        const files = await signProductFiles(db, product.files, EMAIL_EXPIRY);
        await sendPurchaseEmail({
          name,
          email: String(email).trim(),
          productSlug: slug,
          files,
          resend: true,
        });
      } catch (e) {
        console.error("resend failed for", slug, e);
      }
    }

    return json({ success: true });
  } catch (e) {
    console.error("resend-purchase-links error", e);
    return json({ error: "An unexpected error occurred" }, 500);
  }
});
