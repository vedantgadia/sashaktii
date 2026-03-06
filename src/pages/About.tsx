import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Flower2, Star, BookOpen, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">
              The Heart Behind SaShaktii
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              I Know This Pain —{" "}
              <span className="text-primary italic">Because I Lived It</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              My name is Archana Khemka. I'm the founder of SaShaktii Inner Bloom, an Emotional Creation Mentor, and a mother of twins. But before any of that — I was a woman who nearly lost herself to the fertility journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Photo + Story */}
      <section className="py-12 md:py-20 bg-card px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="md:flex items-start gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="md:w-2/5 mb-8 md:mb-0 md:sticky md:top-28">
              <div className="aspect-[3/4] rounded-2xl bg-secondary/20 flex items-center justify-center">
                <Flower2 className="h-20 w-20 text-secondary/40" />
              </div>
              <p className="text-xs text-center text-muted-foreground mt-3 italic">Archana Khemka — Founder, SaShaktii Inner Bloom</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:w-3/5 space-y-6">
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                My fertility journey lasted years. It involved multiple treatment cycles, failed attempts, physical exhaustion, financial strain, and a loneliness so deep that even the people closest to me couldn't reach it.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I remember lying in hospital gowns, scrolling through pregnancy announcements, and wondering if there was something fundamentally wrong with me. I remember smiling at family gatherings while crumbling inside. I remember the silent car rides home after negative results — when even my partner didn't know what to say.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                The medical world gave me protocols. Injections. Timelines. Hope in the form of statistics. But no one — not once — asked me: <span className="italic text-primary font-medium">"How are you feeling through all of this?"</span>
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I realized something that changed everything: my body wasn't failing me. It was overwhelmed. Emotionally dysregulated. Running on anxiety, grief, and self-blame. My nervous system was in survival mode — and no amount of medical intervention could reach what needed emotional healing.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-foreground font-medium leading-relaxed">
                That realization became SaShaktii.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I trained in EFT (Emotional Freedom Techniques), Ho'oponopono, and NLP-based tools. I combined clinical structure with lived wisdom. I built a framework that I wished someone had offered me — one that holds the woman, not just the treatment plan.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                Today, I help women and couples navigate fertility with emotional safety, compassion, and inner strength. Not with toxic positivity or empty promises. With real support for a real struggle.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I Believe */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">What I Believe</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              "Fertility is not just medical — it is emotional, relational, and deeply personal.",
              "Your body is not broken. It may be asking for safety, not punishment.",
              "Women deserve structured emotional care during fertility — not just medical protocols.",
              "Healing the woman heals the journey. The rest can follow.",
              "Couples don't have to lose each other while trying to build a family.",
              "Hope can exist without pressure. Peace can exist without certainty.",
            ].map((belief, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border/50">
                <Heart className="h-4 w-4 mt-1 text-primary shrink-0" />
                <p className="text-foreground/80 leading-relaxed text-sm">{belief}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Training & Experience</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Award, title: "EFT Practitioner", desc: "Certified in Emotional Freedom Techniques" },
              { icon: Star, title: "Ho'oponopono", desc: "Trained in Hawaiian healing and forgiveness practice" },
              { icon: BookOpen, title: "NLP Tools", desc: "Neuro-Linguistic Programming for emotional reframing" },
              { icon: Heart, title: "Lived Experience", desc: "Years of personal fertility journey including IVF" },
              { icon: Flower2, title: "Mother of Twins", desc: "A journey that transformed into purpose" },
              { icon: Award, title: "Coaching Practice", desc: "Hundreds of hours supporting women and couples" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-6 rounded-xl bg-background border border-border/50 text-center">
                <item.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              What I Want You to Know
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              You are not broken. You don't have to carry this alone. And you don't have to be strong here. I created SaShaktii to be the safe space I never had — and it's here for you.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
                <Link to="/emotional-mapping-call">Let's Talk <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 px-8 py-6 rounded-xl">
                <Link to="/work-with-me">Explore Programs</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
