-- ============================================================
-- Paid products: purchase records + private storage bucket
-- ============================================================

CREATE TABLE IF NOT EXISTS public.purchases (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_slug        TEXT NOT NULL,
  product_title       TEXT,
  amount              INTEGER NOT NULL,              -- paise (49900 = Rs 499)
  currency            TEXT NOT NULL DEFAULT 'INR',
  razorpay_order_id   TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT,
  status              TEXT NOT NULL DEFAULT 'created', -- created | paid | failed
  buyer_name          TEXT,
  buyer_email         TEXT NOT NULL,
  buyer_phone         TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at             TIMESTAMPTZ
);

ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
-- Intentionally NO anon/authenticated policies: only edge functions
-- (service role) may read or write. Buyers never touch this table directly.

CREATE INDEX IF NOT EXISTS idx_purchases_email  ON public.purchases (buyer_email);
CREATE INDEX IF NOT EXISTS idx_purchases_slug   ON public.purchases (product_slug);
CREATE INDEX IF NOT EXISTS idx_purchases_status ON public.purchases (status);

-- Private bucket for paid PDFs. `public = false` means files are only
-- reachable through short-lived signed URLs issued after a verified purchase.
INSERT INTO storage.buckets (id, name, public)
VALUES ('paid-products', 'paid-products', false)
ON CONFLICT (id) DO NOTHING;
