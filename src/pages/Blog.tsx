import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const categories = [
  "Emotional Healing During Fertility",
  "IVF & Emotional Safety",
  "Nervous System Regulation",
  "Relationship Support",
  "Miscarriage & Grief",
  "Body Trust",
  "Hope Without Pressure",
  "Partner Support",
  "Founder Reflections",
];

const posts = [
  { title: "Why Your Body Isn't Failing You — It's Asking for Safety", category: "Body Trust", excerpt: "We're taught to push through, to fight, to be strong. But what if your body is actually trying to tell you something different?" },
  { title: "The Emotional Weight of the Two-Week Wait", category: "IVF & Emotional Safety", excerpt: "It's not just waiting. It's hoping, fearing, bargaining, and holding your breath — all at once. Here's how to survive it with your heart intact." },
  { title: "When Fertility Starts Hurting Your Relationship", category: "Relationship Support", excerpt: "Silence, resentment, and unshared grief can quietly erode the bond you need most. Let's talk about what's really happening — and what to do." },
  { title: "5 Ways to Calm Your Nervous System During Treatment", category: "Nervous System Regulation", excerpt: "Your body is in survival mode. These five practices can help bring you back to a place of calm, even in the middle of treatment." },
  { title: "Grief After a Failed Cycle: What No One Tells You", category: "Emotional Healing During Fertility", excerpt: "A negative result isn't just a medical outcome. It's a loss. And it deserves to be grieved, not brushed aside." },
  { title: "To the Partners: What She Needs (Even When She Can't Say It)", category: "Partner Support", excerpt: "She doesn't need you to fix it. She needs you to stay. Here's a simple guide to showing up when words feel impossible." },
];

const Blog = () => {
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
              Compassionate, honest writing about the emotional reality of fertility. Not medical advice — emotional truth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-8 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat, i) => (
              <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 cursor-pointer transition-colors">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <motion.article key={i} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-7 flex flex-col hover:border-primary/20 transition-colors">
                <span className="text-xs font-medium text-secondary mb-3">{post.category}</span>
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

      {/* Newsletter */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">Stay Connected</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-6">Receive gentle, thoughtful emails with new articles and resources. No spam — just support.</motion.p>
            <motion.form variants={fadeInUp} className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              <Button type="submit" className="bg-primary hover:bg-primary/90">Subscribe</Button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
