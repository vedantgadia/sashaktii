import { motion } from "framer-motion";
import { Brain, Heart, Users } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";

const items = [
  {
    icon: Brain,
    title: "Your Body is on High Alert",
    desc: "Constant anxiety and hypervigilance keep your nervous system locked in survival mode.",
  },
  {
    icon: Heart,
    title: "Feeling Completely Alone",
    desc: "Shame and silence create deep loneliness — even when you're surrounded by people.",
  },
  {
    icon: Users,
    title: "Distance Growing with Your Partner",
    desc: "Grief, timing pressure, and unspoken pain can quietly damage the relationship you need most.",
  },
];

export default function RealProblem() {
  return (
    <section className="py-16 md:py-20 bg-background px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-primary tracking-[0.3em] uppercase mb-4">Beneath the Surface</p>
          <h2 className="text-3xl md:text-5xl font-heading text-foreground mb-5 leading-tight tracking-tight text-balance">
            Fertility is not just medical.{" "}
            <span className="text-secondary italic whitespace-nowrap">It is emotional.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Here's what's actually happening beneath the surface — the part no doctor will name.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="p-8 rounded-3xl bg-card border border-border/50 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-5">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <p className="text-center mt-12 text-lg md:text-xl font-heading italic text-foreground">
          None of this is your fault — and all of it can heal.
        </p>
      </div>
    </section>
  );
}
