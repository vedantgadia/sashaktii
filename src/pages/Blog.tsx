import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

const Blog = () => {
  const [subEmail, setSubEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: categories = [] } = useQuery({
    queryKey: ["blog-categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("blog_categories").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const { data: posts = [] } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("blog_posts").select("*, blog_categories(name)").eq("is_published", true).order("published_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubmitting(true);
    const { error } = await supabase.from("toolkit_interests").insert({ email: subEmail.trim(), full_name: "", phone: "", source: "blog" });
    setSubmitting(false);
    if (error) {
      if (error.code === "23505") toast.success("You're already subscribed!");
      else toast.error("Something went wrong. Please try again.");
    } else {
      toast.success("You're subscribed! 💛");
      setSubEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Blog</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              Words That{" "}
              <span className="text-primary italic">Hold You</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Compassionate, honest writing about the emotional reality of fertility. Not medical advice. Emotional truth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="pb-8 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <span key={cat.id} className="text-xs font-medium px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 cursor-pointer transition-colors">
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <motion.article key={post.id} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-7 flex flex-col hover:border-primary/20 transition-colors">
                <span className="text-xs font-medium text-secondary mb-3">{(post as any).blog_categories?.name}</span>
                <h2 className="font-heading text-xl font-semibold text-foreground mb-3 leading-snug">{post.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{post.excerpt}</p>
                <span className="text-sm font-medium text-primary inline-flex items-center gap-1 cursor-pointer hover:gap-2 transition-all">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">Stay Connected</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-6">Receive gentle, thoughtful emails with new articles and resources. No spam. Just support.</motion.p>
            <motion.form variants={fadeInUp} className="flex flex-col sm:flex-row gap-3" onSubmit={handleSubscribe}>
              <input type="email" placeholder="Your email" value={subEmail} onChange={(e) => setSubEmail(e.target.value)} className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={submitting}>{submitting ? "Subscribing..." : "Subscribe"}</Button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
