
-- Insert testimonials
INSERT INTO public.testimonials (name, quote, context, before_state, after_state, sort_order) VALUES
('Priya R.', 'For the first time in years, I felt like someone truly understood my pain without trying to fix it.', 'After 3 failed IVF cycles', 'Emotionally shut down, blaming herself, unable to talk about fertility without crying.', 'Found her voice again, rebuilt trust with her body, and reconnected with her partner.', 1),
('Meera S.', 'Archana helped me see that my worth isn''t tied to whether I become a mother. That shift changed everything.', '2 years of unexplained infertility', 'Consumed by anxiety, comparing herself to others, withdrawing from friends and family.', 'Reclaimed her identity beyond fertility, rebuilt social connections, and found inner peace.', 2),
('Ananya K.', 'I went from dreading every appointment to walking in with calm confidence. The emotional tools she gave me were life-changing.', 'During IUI treatment', 'Panic attacks before clinic visits, insomnia, constant dread about outcomes.', 'Developed a personal calm toolkit, sleeps better, and approaches treatment with steadiness.', 3),
('Kavitha D.', 'My husband and I were falling apart. Archana''s guidance helped us become a team again, even in the hardest moments.', 'Couple support during IVF', 'Communication breakdown with partner, resentment building, feeling isolated in the marriage.', 'Rebuilt open communication, learned to support each other, and strengthened their bond.', 4),
('Sunita M.', 'I finally stopped punishing myself for something that was never my fault. That freedom is indescribable.', 'After pregnancy loss', 'Deep guilt and self-blame, unable to process grief, avoiding all social situations.', 'Released self-blame, honored her grief, and slowly re-engaged with life and relationships.', 5);

-- Insert FAQs
INSERT INTO public.faqs (question, answer, sort_order) VALUES
('What is emotional fertility support?', 'Emotional fertility support focuses on the psychological and emotional challenges of the fertility journey — anxiety, grief, self-blame, relationship strain, and identity loss. It is not medical advice, but evidence-based emotional healing that complements your medical treatment.', 1),
('Is this therapy or counseling?', 'SaShaktii offers specialized emotional wellness coaching for fertility, not licensed therapy. Archana is a certified NLP practitioner and emotional wellness coach. If you need clinical mental health support, we recommend working with a licensed therapist alongside our services.', 2),
('Do I need to be going through IVF to work with you?', 'Not at all. We support women and couples at every stage — trying to conceive naturally, going through IUI/IVF, dealing with loss, or simply feeling emotionally overwhelmed by the journey. You don''t need a diagnosis to deserve support.', 3),
('How do online sessions work?', 'All sessions are conducted via secure video call (Zoom). You can join from anywhere in the world. Sessions are typically 60 minutes, and you''ll receive preparation materials and follow-up resources after each session.', 4),
('What is the Emotional Mapping Call?', 'It''s a free, 30-minute introductory call where we listen to your story, understand your emotional landscape, and help you gain clarity on what kind of support would be most helpful. There''s no pressure and no sales pitch — just genuine care.', 5),
('How much does it cost?', 'Our pricing varies depending on the program. The Emotional Mapping Call is free. Individual sessions and packages are discussed during the call based on your needs. We believe in transparent, fair pricing.', 6),
('Can my partner join the sessions?', 'Absolutely. We offer both individual and couple sessions. Many couples find that having a safe space to communicate about fertility strengthens their relationship significantly.', 7),
('Is everything confidential?', 'Yes, 100%. Everything shared in sessions is strictly confidential. We take your privacy and trust very seriously. You can share openly without any concern.', 8);

-- Insert blog categories
INSERT INTO public.blog_categories (name, sort_order) VALUES
('Emotional Wellness', 1),
('Fertility & Relationships', 2),
('Self-Care & Healing', 3),
('IVF & IUI Support', 4),
('Mindset & Identity', 5);

-- Insert blog posts
INSERT INTO public.blog_posts (title, excerpt, category_id, is_published, published_at) VALUES
('Why Your Body Isn''t Failing You', 'The narrative of body betrayal is one of the most painful parts of infertility. Here''s how to begin rewriting that story.', (SELECT id FROM public.blog_categories WHERE name='Emotional Wellness'), true, now() - interval '5 days'),
('The Grief No One Talks About', 'Fertility grief is disenfranchised grief — society doesn''t always recognize it. But your pain is real and valid.', (SELECT id FROM public.blog_categories WHERE name='Emotional Wellness'), true, now() - interval '12 days'),
('How Fertility Strain Affects Your Relationship', 'When the journey to parenthood puts pressure on your partnership, here''s how to stay connected.', (SELECT id FROM public.blog_categories WHERE name='Fertility & Relationships'), true, now() - interval '20 days'),
('A Simple Practice for the Two-Week Wait', 'The TWW can feel unbearable. This gentle daily practice can help you stay grounded.', (SELECT id FROM public.blog_categories WHERE name='Self-Care & Healing'), true, now() - interval '30 days');
