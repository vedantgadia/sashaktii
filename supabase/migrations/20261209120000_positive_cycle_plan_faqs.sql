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
  'Your session is only for you. Many women find it so helpful that they want their partner to experience it too. They''re welcome to book a session of their own.'
WHERE question = 'Can my partner join the sessions?';

-- ------------------------------------------------------------------
-- Brand rules: no "support", no "evidence-based" claim, lead with the woman.
-- ------------------------------------------------------------------

-- 7. Question and answer used "support" and called the work "evidence-based".
UPDATE public.faqs SET
  question = 'What is emotional fertility coaching?',
  answer = 'It''s coaching for the emotional side of trying to conceive: the anxiety, the grief, the self-blame, the pressure on your relationship, and the feeling of losing yourself. It is not medical advice. It works alongside your medical treatment.'
WHERE question = 'What is emotional fertility support?';

-- 8. "We support women and couples" -> lead with the woman.
UPDATE public.faqs SET answer =
  'Not at all. We work with women at every stage: trying to conceive naturally, going through IUI or IVF, healing after a loss, or simply feeling overwhelmed by the journey. You don''t need a diagnosis to deserve care.'
WHERE question = 'Do I need to be going through IVF to work with you?';

-- 9. Question and answer used "support".
UPDATE public.faqs SET
  question = 'Is SaShaktii medical care?',
  answer = 'No. SaShaktii offers mindset and emotional coaching alongside your medical care. We do not offer medical advice, diagnosis, or treatment. Please keep following your doctor''s guidance.'
WHERE question = 'Is SaShaktii medical support?';

-- 10. "the women we support"
UPDATE public.faqs SET answer =
  'Yes. Many of the women we work with are going through IVF or IUI. Our work helps you manage the emotional weight of treatment, the anxiety, the waiting, the grief, the strain on your relationship, so you can feel steadier throughout.'
WHERE question = 'Can this help if I am doing IVF?';

-- 11. "programs also welcome couples" -> women first; partners through their own session.
UPDATE public.faqs SET answer =
  'Our work is for women who are trying to conceive. If your partner would like to experience it too, they''re welcome to book a session of their own.'
WHERE question = 'Is this only for women?';

-- 12. "specific support for processing"
UPDATE public.faqs SET answer =
  'We hold space for grief, loss, and disappointment. Our framework includes specific tools for processing miscarriage, failed cycles, and the complex emotions that come with them.'
WHERE question = 'What if I''ve had a miscarriage or failed cycles?';

-- 13. "show up supportively"
UPDATE public.faqs SET answer =
  'That''s very common. Our resources include communication tools that help partners show up for you, even when they don''t have the words.'
WHERE question = 'What if my partner is not emotionally expressive?';

-- 14. "evidence-based" claim removed.
UPDATE public.faqs SET answer =
  'SaShaktii draws from emotional healing tools (EFT, NLP principles, nervous system regulation) and some gentle spiritual practices (like Ho''oponopono). It is not therapy and does not replace licensed mental health care.'
WHERE question = 'Is this spiritual or therapeutic?';
