
-- 1) Replace permissive WITH CHECK (true) on public-insert policies with validation

DROP POLICY IF EXISTS "Anyone can insert contact" ON public.contact_submissions;
CREATE POLICY "Anyone can insert contact" ON public.contact_submissions
  FOR INSERT TO public
  WITH CHECK (
    length(btrim(name)) BETWEEN 1 AND 200
    AND length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(btrim(message)) BETWEEN 1 AND 5000
    AND (phone IS NULL OR length(phone) <= 40)
    AND (inquiry_type IS NULL OR length(inquiry_type) <= 100)
  );

DROP POLICY IF EXISTS "Anyone can insert call_bookings" ON public.call_bookings;
CREATE POLICY "Anyone can insert call_bookings" ON public.call_bookings
  FOR INSERT TO public
  WITH CHECK (
    length(btrim(name)) BETWEEN 1 AND 200
    AND length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND (phone IS NULL OR length(phone) <= 40)
    AND (message IS NULL OR length(message) <= 5000)
  );

DROP POLICY IF EXISTS "Anyone can insert newsletter" ON public.toolkit_interests;
CREATE POLICY "Anyone can insert newsletter" ON public.toolkit_interests
  FOR INSERT TO public
  WITH CHECK (
    length(btrim(full_name)) BETWEEN 1 AND 200
    AND length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(btrim(phone)) BETWEEN 1 AND 40
    AND (source IS NULL OR length(source) <= 100)
  );

DROP POLICY IF EXISTS "Anyone can insert webinar_reg" ON public.webinar_registrations;
CREATE POLICY "Anyone can insert webinar_reg" ON public.webinar_registrations
  FOR INSERT TO public
  WITH CHECK (
    length(btrim(first_name)) BETWEEN 1 AND 200
    AND length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND (phone IS NULL OR length(phone) <= 40)
  );

DROP POLICY IF EXISTS "Anyone can insert compatibility_check" ON public.compatibility_check_submissions;
CREATE POLICY "Anyone can insert compatibility_check" ON public.compatibility_check_submissions
  FOR INSERT TO public
  WITH CHECK (
    length(btrim(full_name)) BETWEEN 1 AND 200
    AND length(btrim(email)) BETWEEN 3 AND 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(btrim(phone)) BETWEEN 1 AND 40
    AND length(btrim(journey_stage)) BETWEEN 1 AND 100
    AND length(btrim(primary_pain)) BETWEEN 1 AND 200
    AND length(btrim(coping_style)) BETWEEN 1 AND 200
    AND length(btrim(desired_outcome)) BETWEEN 1 AND 200
    AND length(btrim(healing_readiness)) BETWEEN 1 AND 100
    AND length(btrim(support_level)) BETWEEN 1 AND 100
    AND buying_readiness BETWEEN 0 AND 10
    AND emotional_load BETWEEN 0 AND 10
    AND (open_text IS NULL OR length(open_text) <= 5000)
  );

DROP POLICY IF EXISTS "Anyone can log a download" ON public.download_events;
CREATE POLICY "Anyone can log a download" ON public.download_events
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(btrim(product_slug)) BETWEEN 1 AND 200
    AND length(btrim(resource_id)) BETWEEN 1 AND 200
    AND (lead_email IS NULL OR length(lead_email) <= 320)
    AND (lead_name IS NULL OR length(lead_name) <= 200)
    AND (resource_label IS NULL OR length(resource_label) <= 300)
    AND (resource_type IS NULL OR length(resource_type) <= 100)
    AND (source IS NULL OR length(source) <= 100)
    AND (file_href IS NULL OR length(file_href) <= 2000)
    AND (referrer IS NULL OR length(referrer) <= 2000)
    AND (user_agent IS NULL OR length(user_agent) <= 1000)
    AND (product_title IS NULL OR length(product_title) <= 300)
  );

-- 2) Explicit deny policies on storage.objects for the private paid-products bucket.
-- service_role bypasses RLS, so edge functions still work; anon/authenticated get no access.
DROP POLICY IF EXISTS "Deny public read of paid-products" ON storage.objects;
CREATE POLICY "Deny public read of paid-products" ON storage.objects
  AS RESTRICTIVE FOR SELECT TO anon, authenticated
  USING (bucket_id <> 'paid-products');

DROP POLICY IF EXISTS "Deny public insert to paid-products" ON storage.objects;
CREATE POLICY "Deny public insert to paid-products" ON storage.objects
  AS RESTRICTIVE FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id <> 'paid-products');

DROP POLICY IF EXISTS "Deny public update of paid-products" ON storage.objects;
CREATE POLICY "Deny public update of paid-products" ON storage.objects
  AS RESTRICTIVE FOR UPDATE TO anon, authenticated
  USING (bucket_id <> 'paid-products')
  WITH CHECK (bucket_id <> 'paid-products');

DROP POLICY IF EXISTS "Deny public delete of paid-products" ON storage.objects;
CREATE POLICY "Deny public delete of paid-products" ON storage.objects
  AS RESTRICTIVE FOR DELETE TO anon, authenticated
  USING (bucket_id <> 'paid-products');
