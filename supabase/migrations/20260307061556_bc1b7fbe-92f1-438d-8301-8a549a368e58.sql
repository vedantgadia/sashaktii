
-- 1. Contact form submissions
CREATE TABLE public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  inquiry_type TEXT NOT NULL DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

-- 2. Call bookings (Emotional Mapping Call)
CREATE TABLE public.call_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.call_bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can book a call" ON public.call_bookings FOR INSERT TO anon, authenticated WITH CHECK (true);

-- 3. Blog categories
CREATE TABLE public.blog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read blog categories" ON public.blog_categories FOR SELECT TO anon, authenticated USING (true);

-- 4. Blog posts
CREATE TABLE public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  category_id UUID REFERENCES public.blog_categories(id),
  image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published blog posts" ON public.blog_posts FOR SELECT TO anon, authenticated USING (is_published = true);

-- 5. Testimonials
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  name TEXT NOT NULL,
  context TEXT,
  before_state TEXT,
  after_state TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published testimonials" ON public.testimonials FOR SELECT TO anon, authenticated USING (is_published = true);

-- 6. FAQs
CREATE TABLE public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published FAQs" ON public.faqs FOR SELECT TO anon, authenticated USING (is_published = true);

-- 7. Newsletter subscribers (also toolkit downloads)
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  first_name TEXT,
  source TEXT NOT NULL DEFAULT 'newsletter',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can subscribe" ON public.newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);

-- 8. Webinar registrations
CREATE TABLE public.webinar_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.webinar_registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can register for webinar" ON public.webinar_registrations FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Seed blog categories
INSERT INTO public.blog_categories (name, slug, sort_order) VALUES
  ('Emotional Healing During Fertility', 'emotional-healing', 1),
  ('IVF & Emotional Safety', 'ivf-emotional-safety', 2),
  ('Nervous System Regulation', 'nervous-system', 3),
  ('Relationship Support', 'relationship-support', 4),
  ('Miscarriage & Grief', 'miscarriage-grief', 5),
  ('Body Trust', 'body-trust', 6),
  ('Hope Without Pressure', 'hope-without-pressure', 7),
  ('Partner Support', 'partner-support', 8),
  ('Founder Reflections', 'founder-reflections', 9);

-- Seed existing testimonials
INSERT INTO public.testimonials (quote, name, context, before_state, after_state, sort_order) VALUES
  ('For the first time in two years, I stopped blaming myself. Archana gave me the language and tools to hold myself with compassion instead of punishment.', 'A.', 'After 3 IVF cycles', 'Constant self-blame, guilt, emotional collapse', 'Self-compassion, emotional clarity, inner calm', 1),
  ('This work saved my marriage. We were drowning in silence and grief. Now we talk, we hold each other, and we face this together.', 'R. & S.', 'Couple navigating fertility', 'Silent grief, relationship distance, resentment', 'Open communication, shared grief processing, closeness', 2),
  ('I felt like my body had betrayed me. SaShaktii helped me see that my body was asking for safety, not punishment. That shift changed everything.', 'M.', 'Healing after miscarriage', 'Body hatred, distrust, physical disconnection', 'Body compassion, trust rebuilding, physical reconnection', 3),
  ('I didn''t need someone to fix me. I needed someone who understood. Archana was that person.', 'P.', 'IVF journey support', 'Loneliness, feeling unseen, emotional exhaustion', 'Feeling held, validated, emotionally safe', 4),
  ('I can finally breathe. I''m still on this journey but I don''t feel like I''m drowning anymore.', 'S.', 'TTC for 4 years', 'Anxiety, panic, overwhelm, hopelessness', 'Calm breathing, hope held gently, emotional steadiness', 5),
  ('The framework helped me understand my emotions instead of fighting them. I feel like I have tools now, not just coping.', 'K.', 'Silver Membership', 'Emotional chaos, no tools, constant reactivity', 'Emotional awareness, structured tools, calm responses', 6);

-- Seed existing FAQs
INSERT INTO public.faqs (question, answer, sort_order) VALUES
  ('Is SaShaktii medical support?', 'No. SaShaktii provides emotional healing support alongside your medical care. We do not offer medical advice, diagnosis, or treatment. We complement your fertility treatment with structured emotional support.', 1),
  ('Can this help if I am doing IVF?', 'Absolutely. Many of the women we support are going through IVF or IUI. Our work helps you manage the emotional weight of treatment — the anxiety, the waiting, the grief, the relationship strain — so you can feel steadier throughout.', 2),
  ('Is this only for women?', 'While our primary focus is supporting women, our programs also welcome couples. Fertility affects both partners, and we offer specific tools and resources for partner support and relationship healing.', 3),
  ('Will this guarantee pregnancy?', 'No. We do not promise or guarantee pregnancy outcomes. SaShaktii focuses on emotional healing — reducing anxiety, rebuilding self-worth, restoring body trust, and strengthening relationships during the fertility journey.', 4),
  ('What if I feel emotionally broken?', 'You are not broken. Feeling overwhelmed, exhausted, and disconnected during fertility struggles is deeply normal. Our work is designed to meet you exactly where you are — with compassion, not judgment.', 5),
  ('What if I''ve had a miscarriage or failed cycles?', 'We hold space for grief, loss, and disappointment. Our framework includes specific support for processing miscarriage, failed cycles, and the complex emotions that come with them.', 6),
  ('What if my partner is not emotionally expressive?', 'That''s very common. We provide partner-specific resources and communication tools that help partners show up supportively — even when they don''t have the words.', 7),
  ('Which offer should I start with?', 'If you''re unsure, start with the free Inner Calm Fertility Toolkit or book an Emotional Mapping Call. Both are free, no-pressure ways to experience our support and find clarity on what you need.', 8),
  ('What happens in the Emotional Mapping Call?', 'It''s a free 30-minute call with Archana. We listen, map your emotional landscape, and help you understand what kind of support would serve you best. It is not a sales call — it''s a support-led conversation.', 9),
  ('Is this spiritual or therapeutic?', 'SaShaktii draws from evidence-based emotional healing modalities (EFT, NLP principles, nervous system regulation) and some gentle spiritual practices (like Ho''oponopono). It is not therapy and does not replace licensed mental health care.', 10),
  ('Do I need prior coaching experience?', 'Not at all. Our programs are designed for anyone — no prior experience with coaching, therapy, or emotional healing work is required.', 11),
  ('Can I join if I''m taking a break from treatment?', 'Yes. Emotional healing doesn''t stop when treatment pauses. Many women find that a treatment break is actually the perfect time to rebuild emotional safety and resilience.', 12);

-- Seed existing blog posts
INSERT INTO public.blog_posts (title, slug, excerpt, category_id, is_published, published_at) VALUES
  ('Why Your Body Isn''t Failing You — It''s Asking for Safety', 'body-not-failing-you', 'We''re taught to push through, to fight, to be strong. But what if your body is actually trying to tell you something different?', (SELECT id FROM public.blog_categories WHERE slug = 'body-trust'), true, now()),
  ('The Emotional Weight of the Two-Week Wait', 'two-week-wait', 'It''s not just waiting. It''s hoping, fearing, bargaining, and holding your breath — all at once. Here''s how to survive it with your heart intact.', (SELECT id FROM public.blog_categories WHERE slug = 'ivf-emotional-safety'), true, now()),
  ('When Fertility Starts Hurting Your Relationship', 'fertility-hurting-relationship', 'Silence, resentment, and unshared grief can quietly erode the bond you need most. Let''s talk about what''s really happening — and what to do.', (SELECT id FROM public.blog_categories WHERE slug = 'relationship-support'), true, now()),
  ('5 Ways to Calm Your Nervous System During Treatment', 'calm-nervous-system', 'Your body is in survival mode. These five practices can help bring you back to a place of calm, even in the middle of treatment.', (SELECT id FROM public.blog_categories WHERE slug = 'nervous-system'), true, now()),
  ('Grief After a Failed Cycle: What No One Tells You', 'grief-after-failed-cycle', 'A negative result isn''t just a medical outcome. It''s a loss. And it deserves to be grieved, not brushed aside.', (SELECT id FROM public.blog_categories WHERE slug = 'emotional-healing'), true, now()),
  ('To the Partners: What She Needs (Even When She Can''t Say It)', 'what-she-needs-from-partners', 'She doesn''t need you to fix it. She needs you to stay. Here''s a simple guide to showing up when words feel impossible.', (SELECT id FROM public.blog_categories WHERE slug = 'partner-support'), true, now());
