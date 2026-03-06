import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const testimonials = [
  { quote: "For the first time in two years, I stopped blaming myself. Archana gave me the language and tools to hold myself with compassion instead of punishment.", name: "A.", context: "After 3 IVF cycles", before: "Constant self-blame, guilt, emotional collapse", after: "Self-compassion, emotional clarity, inner calm" },
  { quote: "This work saved my marriage. We were drowning in silence and grief. Now we talk, we hold each other, and we face this together.", name: "R. & S.", context: "Couple navigating fertility", before: "Silent grief, relationship distance, resentment", after: "Open communication, shared grief processing, closeness" },
  { quote: "I felt like my body had betrayed me. SaShaktii helped me see that my body was asking for safety, not punishment. That shift changed everything.", name: "M.", context: "Healing after miscarriage", before: "Body hatred, distrust, physical disconnection", after: "Body compassion, trust rebuilding, physical reconnection" },
  { quote: "I didn't need someone to fix me. I needed someone who understood. Archana was that person.", name: "P.", context: "IVF journey support", before: "Loneliness, feeling unseen, emotional exhaustion", after: "Feeling held, validated, emotionally safe" },
  { quote: "I can finally breathe. I'm still on this journey but I don't feel like I'm drowning anymore.", name: "S.", context: "TTC for 4 years", before: "Anxiety, panic, overwhelm, hopelessness", after: "Calm breathing, hope held gently, emotional steadiness" },
  { quote: "The framework helped me understand my emotions instead of fighting them. I feel like I have tools now, not just coping.", name: "K.", context: "Silver Membership", before: "Emotional chaos, no tools, constant reactivity", after: "Emotional awareness, structured tools, calm responses" },
];

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">Stories of Healing</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              Voices From the{" "}
              <span className="text-primary italic">Journey</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real emotional transformations. Not pregnancy guarantees — but the healing that makes the journey bearable, meaningful, and whole.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 md:flex gap-8">
                <div className="md:w-1/2 mb-6 md:mb-0">
                  <Quote className="h-6 w-6 text-secondary/40 mb-4" />
                  <p className="text-foreground/80 italic leading-relaxed text-lg mb-4">{t.quote}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-semibold text-foreground">{t.name}</span>
                    <span className="text-sm text-muted-foreground">· {t.context}</span>
                  </div>
                </div>
                <div className="md:w-1/2 md:border-l md:border-border/50 md:pl-8">
                  <div className="mb-4">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Before</p>
                    <p className="text-sm text-foreground/60">{t.before}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-primary uppercase tracking-wider mb-2">After</p>
                    <p className="text-sm text-foreground/80">{t.after}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-card px-4">
        <p className="text-center text-xs text-muted-foreground max-w-xl mx-auto">
          Names are abbreviated for privacy. Success at SaShaktii is measured through emotional healing, self-worth, relationship health, and inner peace — not pregnancy outcomes.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
