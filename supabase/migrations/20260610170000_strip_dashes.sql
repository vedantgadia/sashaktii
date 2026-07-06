-- Remove em dashes (—) and en dashes (–) from live, user-facing DB content.
-- Replaces a spaced dash with a comma, and any remaining bare dash with a comma.
-- Guarded by LIKE so only affected rows are touched.

UPDATE public.faqs SET
  question = replace(replace(replace(question, ' — ', ', '), '—', ', '), '–', '-'),
  answer   = replace(replace(replace(answer,   ' — ', ', '), '—', ', '), '–', '-')
WHERE question LIKE '%—%' OR question LIKE '%–%'
   OR answer   LIKE '%—%' OR answer   LIKE '%–%';

UPDATE public.blog_posts SET
  title   = replace(replace(replace(title,   ' — ', ', '), '—', ', '), '–', '-'),
  excerpt = replace(replace(replace(excerpt, ' — ', ', '), '—', ', '), '–', '-'),
  content = replace(replace(replace(content, ' — ', ', '), '—', ', '), '–', '-')
WHERE title   LIKE '%—%' OR title   LIKE '%–%'
   OR excerpt LIKE '%—%' OR excerpt LIKE '%–%'
   OR content LIKE '%—%' OR content LIKE '%–%';

UPDATE public.testimonials SET
  quote   = replace(replace(replace(quote,   ' — ', ', '), '—', ', '), '–', '-'),
  context = replace(replace(replace(context, ' — ', ', '), '—', ', '), '–', '-')
WHERE quote   LIKE '%—%' OR quote   LIKE '%–%'
   OR context LIKE '%—%' OR context LIKE '%–%';
