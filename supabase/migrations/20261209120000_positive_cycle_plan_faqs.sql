-- Fix only the FAQs that state things that are no longer true.
-- Every other FAQ is left exactly as it is.
--
-- Rows are matched by their question. The migration history has two FAQ sets and it is
-- not clear which one is live, so both are covered. A line that matches nothing does nothing.
--
-- Nothing is deleted. The two questions that are only about the retired call are hidden
-- (is_published = false) and can be shown again with:
--   UPDATE public.faqs SET is_published = true WHERE question = '...';

-- 1. Hide the questions that are only about the retired call.
UPDATE public.faqs SET is_published = false
WHERE question IN (
  'What is the Emotional Mapping Call?',
  'What happens in the Emotional Mapping Call?'
);

-- 2. Price: the first step is now a paid session, not a free call.
UPDATE public.faqs SET answer =
  'The Positive Cycle Plan is a private 45-minute online session with Archana, for ₹2,499. The session fee is non-refundable. Our free toolkit and guided workbooks are on the Toolkit page.'
WHERE question = 'How much does it cost?';

-- 3. Where to start: the free call no longer exists.
UPDATE public.faqs SET answer =
  'If you''re unsure, start with the free toolkit. When you''re ready for a private session, book The Positive Cycle Plan: 45 minutes online with Archana, to find what to change this month so your next cycle feels different.'
WHERE question = 'Which offer should I start with?';

-- 4. Sessions: they are not 60 minutes, and the booking link is Google Meet.
UPDATE public.faqs SET answer =
  'All sessions are online video calls, so you can join from anywhere in the world. When you book The Positive Cycle Plan, your Google Meet link arrives as soon as you choose your slot. Please join from a quiet place where you can be alone and speak freely.'
WHERE question = 'How do online sessions work?';

-- 5. Credentials: use the approved wording.
UPDATE public.faqs SET answer =
  'SaShaktii offers mindset and emotional coaching, not licensed therapy. Archana is an ICF MCC Trained Coach and NLP Master Practitioner. If you need clinical mental health care, we recommend working with a licensed therapist alongside our sessions.'
WHERE question = 'Is this therapy or counseling?';

-- 6. Partners: they join through a session of their own, not a couple session.
UPDATE public.faqs SET answer =
  'Your session is only for you. Many women find it so helpful that they want their partner to experience it too. He''s welcome to book a session of his own.'
WHERE question = 'Can my partner join the sessions?';
