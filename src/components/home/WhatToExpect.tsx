import { motion } from "framer-motion";
import { fadeInUp, stagger } from "@/lib/animations";

const steps = [
  {
    num: "01",
    title: "The Positive Cycle Plan",
    desc: "A private 45-minute online session. We find what to change this month, so your next cycle feels different.",
  },
  {
    num: "02",
    title: "Personalised Plan",
    desc: "Together we map your nervous system, your relationships, and your healing path.",
  },
  {
    num: "03",
    title: "Ongoing Sessions",
    desc: "If you want to go deeper, we keep working together, at your pace, until you feel like yourself again.",
  },
];

export default function WhatToExpect() {
  return (
    <section className="py-16 md:py-20 bg-background px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="text-center mb-14">
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-primary tracking-[0.3em] uppercase mb-4">
            What to Expect
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance">
            Your First Three <span className="italic text-secondary whitespace-nowrap">Steps.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            No mystery, no pressure. Here's exactly how working together begins.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="relative bg-card rounded-3xl p-7 border border-border/40 shadow-sm text-center">
              <div className="relative z-10 inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary text-secondary-foreground font-heading text-2xl font-semibold mb-5 mx-auto shadow-lg">
                {step.num}
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
