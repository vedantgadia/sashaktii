-- Replace the FAQ set for the new positioning (coach for women trying to conceive)
-- and the new entry session, The Positive Cycle Plan.
--
-- The old FAQs talked about a free 30-minute Emotional Mapping Call, "not a sales call",
-- Zoom, 60-minute sessions and "certified NLP practitioner". None of that is true now.
--
-- Nothing is deleted. Old rows are only hidden (is_published = false), so any of them
-- can be brought back with:  UPDATE public.faqs SET is_published = true WHERE id = '...';

UPDATE public.faqs SET is_published = false WHERE is_published = true;

INSERT INTO public.faqs (question, answer, sort_order, is_published) VALUES
('Is this a medical consultation?',
 'No. I''m not a doctor and I don''t give medical advice. This work is about your mind, your emotions and how you go through this journey. Please keep following your doctor''s guidance.',
 1, true),
('Will this help me get pregnant?',
 'I can''t promise a result on any report, and I''d be wary of anyone who does. What I can promise is that you''ll leave clearer, lighter, and with a plan for this month.',
 2, true),
('Where do I start?',
 'With The Positive Cycle Plan. It''s a private 45-minute online session with me, for ₹2,499. In it, we find what to change this month so your next cycle feels different. The session fee is non-refundable.',
 3, true),
('I''m not on any treatment right now. Is this still for me?',
 'Yes. Whether you''re trying naturally, taking a break, or still deciding, this meets you where you are.',
 4, true),
('What if I get emotional on the call?',
 'That''s completely okay. This is a safe space. Nothing you feel is too much.',
 5, true),
('Is it confidential?',
 'Yes. What you share stays between us.',
 6, true),
('Is this therapy?',
 'No. This is mindset and emotional coaching, not licensed therapy. If you need clinical mental health care, please work with a licensed professional as well.',
 7, true),
('How do the sessions work?',
 'All sessions are online video calls, so you can join from anywhere. When you book, your Google Meet link arrives straight away. Please join from a quiet place where you can be alone and speak freely.',
 8, true),
('Can my partner join?',
 'Your session is only for you. Many women find it so helpful that they want their partner to experience it too. He''s welcome to book a session of his own.',
 9, true),
('Can we talk in Hindi?',
 'Yes. If you feel more at home in Hindi, we can have our whole conversation in Hindi.',
 10, true);
