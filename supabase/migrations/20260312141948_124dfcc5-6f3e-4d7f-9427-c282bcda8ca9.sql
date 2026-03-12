
-- Add CHECK constraints for field lengths and email format on public insert tables

-- contact_submissions
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_name_length CHECK (char_length(name) <= 200),
  ADD CONSTRAINT contact_email_length CHECK (char_length(email) <= 255),
  ADD CONSTRAINT contact_email_format CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  ADD CONSTRAINT contact_message_length CHECK (char_length(message) <= 5000),
  ADD CONSTRAINT contact_phone_length CHECK (phone IS NULL OR char_length(phone) <= 30),
  ADD CONSTRAINT contact_inquiry_type_valid CHECK (inquiry_type IS NULL OR inquiry_type IN ('General Inquiry', 'Coaching', 'Collaboration', 'Media', 'Other'));

-- call_bookings
ALTER TABLE public.call_bookings
  ADD CONSTRAINT booking_name_length CHECK (char_length(name) <= 200),
  ADD CONSTRAINT booking_email_length CHECK (char_length(email) <= 255),
  ADD CONSTRAINT booking_email_format CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  ADD CONSTRAINT booking_phone_length CHECK (phone IS NULL OR char_length(phone) <= 30),
  ADD CONSTRAINT booking_message_length CHECK (message IS NULL OR char_length(message) <= 5000);

-- toolkit_interests
ALTER TABLE public.toolkit_interests
  ADD CONSTRAINT toolkit_email_length CHECK (char_length(email) <= 255),
  ADD CONSTRAINT toolkit_email_format CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  ADD CONSTRAINT toolkit_name_length CHECK (first_name IS NULL OR char_length(first_name) <= 200),
  ADD CONSTRAINT toolkit_phone_length CHECK (phone IS NULL OR char_length(phone) <= 30);

-- webinar_registrations
ALTER TABLE public.webinar_registrations
  ADD CONSTRAINT webinar_email_length CHECK (char_length(email) <= 255),
  ADD CONSTRAINT webinar_email_format CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  ADD CONSTRAINT webinar_name_length CHECK (char_length(first_name) <= 200),
  ADD CONSTRAINT webinar_phone_length CHECK (phone IS NULL OR char_length(phone) <= 30);
