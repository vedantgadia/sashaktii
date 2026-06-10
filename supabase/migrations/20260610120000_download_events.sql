-- ============================================================
-- Download analytics: capture every resource download (what, when, by whom)
-- ============================================================

CREATE TABLE IF NOT EXISTS public.download_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_slug    TEXT NOT NULL,              -- e.g. "cbc", "two-week-wait"
  product_title   TEXT,                       -- human title at time of download
  resource_id     TEXT NOT NULL,              -- stable id for the file, e.g. "tww-audio1-panic-reset"
  resource_label  TEXT,                       -- button label, e.g. "Download Part 1 Workbook"
  resource_type   TEXT,                       -- "pdf" | "audio" | "image"
  file_href       TEXT,                       -- path that was downloaded
  lead_email      TEXT,                       -- captured from the download-gate form
  lead_name       TEXT,
  lead_id         UUID,                       -- optional link to toolkit_interests.id
  source          TEXT,                       -- "product_detail" | "resource_listing"
  referrer        TEXT,
  user_agent      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.download_events ENABLE ROW LEVEL SECURITY;

-- Anyone (anon visitor) may log a download. No SELECT policy is granted,
-- so the raw events (with emails) are only readable by the service role /
-- Supabase dashboard, keeping lead PII private.
CREATE POLICY "Anyone can log a download"
  ON public.download_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_download_events_resource ON public.download_events (resource_id);
CREATE INDEX IF NOT EXISTS idx_download_events_product  ON public.download_events (product_slug);
CREATE INDEX IF NOT EXISTS idx_download_events_email    ON public.download_events (lead_email);
CREATE INDEX IF NOT EXISTS idx_download_events_created  ON public.download_events (created_at);

-- ============================================================
-- Aggregate view: downloads per resource (no PII columns exposed).
-- security_invoker=on makes it respect the caller's RLS, so anon sees nothing;
-- the dashboard / service role sees the full picture.
-- ============================================================
CREATE OR REPLACE VIEW public.download_stats
WITH (security_invoker = true) AS
SELECT
  product_slug,
  product_title,
  resource_id,
  resource_label,
  resource_type,
  COUNT(*)                       AS total_downloads,
  COUNT(DISTINCT lead_email)     AS unique_people,
  MIN(created_at)                AS first_downloaded_at,
  MAX(created_at)                AS last_downloaded_at
FROM public.download_events
GROUP BY product_slug, product_title, resource_id, resource_label, resource_type
ORDER BY total_downloads DESC;
