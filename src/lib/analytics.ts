import { supabase } from "@/integrations/supabase/client";

const LEAD_KEY = "sashaktii_lead";

export type Lead = {
  email: string;
  name?: string;
  id?: string;
};

/** Persist the visitor identity captured by the download-gate form. */
export const saveLead = (lead: Lead) => {
  try {
    localStorage.setItem(LEAD_KEY, JSON.stringify(lead));
  } catch {
    /* storage unavailable, ignore */
  }
};

/** Read the previously captured visitor identity (if any). */
export const getLead = (): Lead | null => {
  try {
    const raw = localStorage.getItem(LEAD_KEY);
    return raw ? (JSON.parse(raw) as Lead) : null;
  } catch {
    return null;
  }
};

/** Derive a stable resource id from a file path, e.g.
 *  "/downloads/tww/tww-audio1-panic-reset.m4a" -> "tww-audio1-panic-reset" */
const resourceIdFromHref = (href: string) =>
  href
    .split("/")
    .pop()!
    .replace(/\.[a-z0-9]+$/i, "");

type TrackArgs = {
  productSlug: string;
  productTitle?: string;
  resourceLabel?: string;
  resourceType?: string;
  fileHref: string;
  source: "product_detail" | "resource_listing" | "paid_product";
};

/**
 * Log a download event to Supabase. Fire-and-forget: never blocks or throws
 * into the UI, so a failed log can never stop an actual download.
 */
export const trackDownload = (args: TrackArgs) => {
  const lead = getLead();
  const payload = {
    product_slug: args.productSlug,
    product_title: args.productTitle ?? null,
    resource_id: resourceIdFromHref(args.fileHref),
    resource_label: args.resourceLabel ?? null,
    resource_type: args.resourceType ?? null,
    file_href: args.fileHref,
    lead_email: lead?.email ?? null,
    lead_name: lead?.name ?? null,
    lead_id: lead?.id ?? null,
    source: args.source,
    referrer: typeof document !== "undefined" ? document.referrer || null : null,
    user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
  };

  // Don't await: the browser handles the file download in parallel.
  // Cast: download_events is app-managed and may not be in the generated types
  // (Lovable regenerates types.ts from the live DB schema).
  void (supabase as unknown as {
    from: (t: string) => { insert: (v: unknown) => Promise<{ error: { message: string } | null }> };
  })
    .from("download_events")
    .insert(payload)
    .then(({ error }) => {
      if (error) console.warn("download tracking failed", error.message);
    });
};
