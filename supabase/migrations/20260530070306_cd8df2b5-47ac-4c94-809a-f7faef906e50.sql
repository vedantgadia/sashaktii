ALTER TABLE public.compatibility_check_submissions
  ADD COLUMN IF NOT EXISTS journey_duration text,
  ADD COLUMN IF NOT EXISTS age_range text,
  ADD COLUMN IF NOT EXISTS medical_context text[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS primary_pain_other text,
  ADD COLUMN IF NOT EXISTS coping_style_other text,
  ADD COLUMN IF NOT EXISTS desired_outcome_other text,
  ADD COLUMN IF NOT EXISTS location text,
  ADD COLUMN IF NOT EXISTS referral_source text;

ALTER TABLE public.compatibility_check_submissions
  ALTER COLUMN buying_readiness SET DEFAULT 0;