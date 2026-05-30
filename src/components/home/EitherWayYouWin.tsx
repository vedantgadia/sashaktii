import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp, stagger } from "@/lib/animations";

const conceiveLines = [
  "Not traumatised — but transformed.",
  "Your relationship stays intact.",
  "You meet your child as the woman you fought to become.",
];

const waitingLines = [
  "Not in survival mode. Not in a waiting room.",
  "Connected to your partner. Connected to yourself.",
  "With tools you carry for the rest of your life.",
];

export default function EitherWayYouWin() {
  return (
    <section className="py-16 md:py-24 bg-muted px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-primary tracking-[0.3em] uppercase text-center mb-4">
            The Promise
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground text-center mb-14 leading-tight tracking-tight text-balance">
            Two Paths. <span className="italic text-secondary whitespace-nowrap">One Outcome.</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <motion.div variants={fadeInUp} className="rounded-[2rem] p-8 md:p-10 bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 shadow-sm">
              <p className="text-xs font-semibold text-secondary tracking-[0.25em] uppercase mb-5">
                If You Conceive Today
              </p>
              <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground leading-snug mb-6">
                You enter pregnancy <span className="italic">healed, regulated, ready.</span>
              </h3>
              <ul className="space-y-3">
                {conceiveLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} className="rounded-[2rem] p-8 md:p-10 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 shadow-sm">
              <p className="text-xs font-semibold text-primary tracking-[0.25em] uppercase mb-5">
                If It Takes More Time
              </p>
              <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground leading-snug mb-6">
                You live those months <span className="italic">fully.</span>
              </h3>
              <ul className="space-y-3">
                {waitingLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          <motion.p variants={fadeInUp} className="text-center mt-14 text-3xl md:text-5xl font-heading italic text-secondary tracking-wide leading-tight">
            Either way, you win today.
          </motion.p>
          <motion.div variants={fadeInUp} className="text-center mt-8">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 rounded-full shadow-lg">
              <Link to="/emotional-mapping-call">Find Out Which Path Is Yours</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
