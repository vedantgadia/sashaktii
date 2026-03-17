-- Rename first_name to full_name in toolkit_interests
ALTER TABLE public.toolkit_interests RENAME COLUMN first_name TO full_name;

-- Make phone and full_name NOT NULL with defaults for existing rows
UPDATE public.toolkit_interests SET phone = '' WHERE phone IS NULL;
UPDATE public.toolkit_interests SET full_name = '' WHERE full_name IS NULL;
ALTER TABLE public.toolkit_interests ALTER COLUMN phone SET NOT NULL;
ALTER TABLE public.toolkit_interests ALTER COLUMN full_name SET NOT NULL;

-- Create compatibility_check_submissions table
CREATE TABLE public.compatibility_check_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  journey_stage text NOT NULL,
  emotional_load integer NOT NULL DEFAULT 5,
  primary_pain text NOT NULL,
  support_level text NOT NULL,
  coping_style text NOT NULL,
  healing_readiness text NOT NULL,
  desired_outcome text NOT NULL,
  buying_readiness integer NOT NULL DEFAULT 5,
  open_text text DEFAULT ''
);

ALTER TABLE public.compatibility_check_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert compatibility_check"
  ON public.compatibility_check_submissions
  FOR INSERT
  TO public
  WITH CHECK (true);