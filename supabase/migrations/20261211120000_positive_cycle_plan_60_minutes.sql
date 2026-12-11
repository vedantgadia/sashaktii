-- The Positive Cycle Plan is now a 60-minute session (was 45 minutes).
-- Changes only FAQ answers that mention the old length. Safe to run more than once.
UPDATE public.faqs
SET answer = replace(replace(answer, '45-minute', '60-minute'), '45 minutes', '60 minutes')
WHERE answer LIKE '%45-minute%' OR answer LIKE '%45 minutes%';
