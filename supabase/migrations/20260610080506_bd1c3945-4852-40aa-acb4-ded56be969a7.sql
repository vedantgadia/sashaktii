
-- Revoke any read access from public roles on sensitive submission tables.
-- RLS is enabled with no SELECT policy, so reads are already denied, but we
-- make it explicit at the grant level too. service_role retains full access.

REVOKE SELECT ON public.contact_submissions FROM anon, authenticated;
REVOKE SELECT ON public.call_bookings FROM anon, authenticated;
REVOKE SELECT ON public.toolkit_interests FROM anon, authenticated;
REVOKE SELECT ON public.webinar_registrations FROM anon, authenticated;
REVOKE SELECT ON public.compatibility_check_submissions FROM anon, authenticated;

-- Add an explicit restrictive SELECT policy that denies all non-service reads.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'contact_submissions',
    'call_bookings',
    'toolkit_interests',
    'webinar_registrations',
    'compatibility_check_submissions'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Deny select to public roles" ON public.%I', t);
    EXECUTE format(
      'CREATE POLICY "Deny select to public roles" ON public.%I AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false)',
      t
    );
  END LOOP;
END $$;
