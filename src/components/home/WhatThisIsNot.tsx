import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";

const notList = [
  "Medical advice or fertility treatment.",
  "A list of foods, yoga poses, or supplements.",
  'Another person telling you to "just relax."',
  "A promise that you will get pregnant.",
];

const isList = [
  "A structured, evidence-based emotional transformation journey.",
  "Nervous-system regulation, EFT, Ho'oponopono, relationship healing.",
  "Works alongside your medical treatment — not against it.",
  "Healing what no doctor can: the woman beneath the patient.",
];

export default function WhatThisIsNot() {
  return (
    <section className="py-16 md:py-20 bg-muted px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}>
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4 text-center">
            A Quick Note
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading text-foreground text-center mb-12 leading-tight">
            Before we go further, let's be clear.
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={fadeInUp} className="bg-card rounded-3xl p-8 border border-border/40 shadow-sm">
              <p className="text-xs font-semibold text-secondary tracking-[0.25em] uppercase mb-5">What this is NOT</p>
              <ul className="space-y-3">
                {notList.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/80">
                    <X className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-primary/5 rounded-3xl p-8 border-l-4 border-primary shadow-sm">
              <p className="text-xs font-semibold text-primary tracking-[0.25em] uppercase mb-5">What this IS</p>
              <ul className="space-y-3">
                {isList.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/85">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
