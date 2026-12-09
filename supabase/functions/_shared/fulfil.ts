import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { PAID_PRODUCTS, STORAGE_BUCKET, type PaidFile } from "./products.ts";

export function serviceClient() {
  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}

export type SignedFile = { label: string; url: string };

/** Generate short-lived signed download URLs for a product's files. */
export async function signProductFiles(
  client: ReturnType<typeof serviceClient>,
  files: PaidFile[],
  expiresInSeconds: number,
): Promise<SignedFile[]> {
  const out: SignedFile[] = [];
  for (const f of files) {
    // download:true adds Content-Disposition: attachment so the browser saves
    // the PDF instead of rendering it inline.
    const filename = f.path.split("/").pop() || "sashaktii.pdf";
    const { data, error } = await client.storage
      .from(STORAGE_BUCKET)
      .createSignedUrl(f.path, expiresInSeconds, { download: filename });
    if (error || !data) throw new Error(`Signing failed for ${f.path}: ${error?.message}`);
    out.push({ label: f.label, url: data.signedUrl });
  }
  return out;
}

/**
 * Send the purchase receipt email (buyer + admin) via Resend.
 * Best-effort: callers should not fail the payment flow if this throws.
 */
export async function sendPurchaseEmail(params: {
  name: string;
  email: string;
  productSlug: string;
  files: SignedFile[];
  resend?: boolean;
}): Promise<void> {
  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY not configured; skipping receipt email");
    return;
  }
  const product = PAID_PRODUCTS[params.productSlug];
  const title = product?.title ?? "Your SaShaktii Program";
  const fromEmail = "noreply@updates.sashaktii.com";
  const adminEmail = "hello@sashaktii.com";
  const safeName = escapeHtml(params.name || "");

  const buttons = params.files
    .map(
      (f) => `
      <div style="text-align:center;margin:16px 0;">
        <a href="${f.url}" style="display:inline-block;background-color:#C44779;color:#ffffff;padding:14px 32px;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">Download: ${escapeHtml(f.label)}</a>
      </div>`,
    )
    .join("");

  const heading = params.resend ? "Here are your download links again" : "Thank you for your purchase";

  const buyerHtml = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;color:#374151;">
      <p style="font-size:16px;line-height:1.7;">Hi ${safeName || "there"},</p>
      <p style="font-size:16px;line-height:1.7;">${heading}. You now have lifetime access to <strong>${escapeHtml(title)}</strong>. 💛</p>
      ${buttons}
      <p style="font-size:14px;line-height:1.7;color:#6b7280;">These download links stay active for 7 days. If they expire, just visit the product page and use "Get my links again" with this email, and we will send fresh links.</p>
      <p style="font-size:16px;line-height:1.7;">Take it gently, at your own pace.</p>
      <p style="font-size:16px;line-height:1.7;">With warmth,<br/>Team SaShaktii</p>
    </div>`;

  const emails = [
    {
      from: fromEmail,
      to: [params.email],
      subject: params.resend
        ? `Your SaShaktii download links 💛`
        : `Your SaShaktii program is ready, ${safeName || "friend"} 💛`,
      html: buyerHtml,
    },
  ];

  // Notify admin only on a fresh purchase, not on resends.
  if (!params.resend) {
    emails.push({
      from: fromEmail,
      to: [adminEmail],
      subject: `New purchase: ${escapeHtml(title)}, ${safeName || params.email}`,
      html: `<h2>New purchase</h2><p><strong>Product:</strong> ${escapeHtml(title)}</p><p><strong>Name:</strong> ${safeName || "N/A"}</p><p><strong>Email:</strong> ${escapeHtml(params.email)}</p>`,
    });
  }

  await Promise.all(
    emails.map((e) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify(e),
      })
    ),
  );
}

/**
 * Send the call-booking confirmation email (buyer + admin) via Resend.
 * Best-effort: callers must not fail the payment flow if this throws.
 */
export async function sendCallConfirmationEmail(params: {
  name: string;
  email: string;
  bookingUrl: string;
  productTitle: string;
  amountInr: number;
  refundNote?: string;
}): Promise<void> {
  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY not configured; skipping call email");
    return;
  }
  const fromEmail = "noreply@updates.sashaktii.com";
  const adminEmail = "hello@sashaktii.com";
  const safeName = escapeHtml(params.name || "");

  const buyerHtml = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;color:#374151;">
      <p style="font-size:16px;line-height:1.7;">Hi ${safeName || "there"},</p>
      <p style="font-size:16px;line-height:1.7;">Your payment for ${escapeHtml(params.productTitle)} is received. 💛</p>
      ${params.refundNote ? `<p style="font-size:16px;line-height:1.7;">${escapeHtml(params.refundNote)}</p>` : ""}
      <p style="font-size:16px;line-height:1.7;">If you have not yet picked your time, choose one here. Your Google Meet link arrives as soon as you book.</p>
      <p style="font-size:16px;line-height:1.7;">Can't find a time that works for you? Reply to this email or write to hello@sashaktii.com with the times that suit you.</p>
      <div style="text-align:center;margin:24px 0;">
        <a href="${params.bookingUrl}" style="display:inline-block;background-color:#4A6741;color:#ffffff;padding:14px 32px;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">Choose My Time</a>
      </div>
      <p style="font-size:16px;line-height:1.7;">You do not have to have everything figured out. Just show up as you are.</p>
      <p style="font-size:16px;line-height:1.7;">With warmth,<br/>Team SaShaktii</p>
    </div>`;

  const emails = [
    {
      from: fromEmail,
      to: [params.email],
      subject: `Your session with Archana: choose your time 💛`,
      html: buyerHtml,
    },
    {
      from: fromEmail,
      to: [adminEmail],
      subject: `New paid call booking: ${safeName || params.email}`,
      html: `<h2>New paid call booking</h2><p><strong>Name:</strong> ${safeName || "N/A"}</p><p><strong>Email:</strong> ${escapeHtml(params.email)}</p><p><strong>Session:</strong> ${escapeHtml(params.productTitle)}</p><p>Rs ${params.amountInr.toLocaleString("en-IN")} received. Check the slot in Calendly.</p>`,
    },
  ];

  await Promise.all(
    emails.map((e) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify(e),
      })
    ),
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
