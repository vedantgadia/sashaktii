import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flower2, ArrowRight } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";
import { whoCards, type WhoCard } from "./data";

function Card({ card }: { card: WhoCard }) {
  return (
    <Link to="/contact">
      <motion.div
        variants={fadeInUp}
        className={`group relative ${card.bg} rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-card hover:shadow-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-card/40 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
        <div
          className={`w-16 h-16 ${card.iconBg} rounded-2xl flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
          {card.icon}
        </div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-3 relative z-10">{card.title}</h3>
        <p className="text-muted-foreground leading-relaxed relative z-10 mb-6">{card.caption}</p>
        <div className="flex items-center text-sm font-medium text-secondary relative z-10">
          Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </motion.div>
    </Link>
  );
}

export default function WhoThisIsFor() {
  return (
    <section className="py-16 lg:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="w-full lg:w-1/3 lg:sticky lg:top-32">
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 shadow-sm mb-6">
              <Flower2 className="w-4 h-4 text-secondary" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Your Journey
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-heading text-foreground mb-6 leading-[1.1] tracking-tight text-balance">
              Is This <span className="italic text-secondary whitespace-nowrap">You?</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg leading-relaxed mb-8">
              Honoring every path to motherhood. A safe, nurturing space tailored to the specific emotional challenges of your unique experience.
            </motion.p>
            <motion.div variants={fadeInUp} className="rounded-2xl border border-secondary/20 bg-secondary/5 p-5">
              <p className="text-sm text-foreground mb-3 font-medium">Not sure if this is right for you?</p>
              <Link to="/compatibility-check" className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm hover:gap-2 transition-all">
                Take our 2-minute compatibility check <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="w-full lg:w-2/3">
            <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
              <div className="flex flex-col gap-6 lg:gap-8">
                {[whoCards[0], whoCards[2], whoCards[4]].map((card, idx) => (
                  <Card key={idx} card={card} />
                ))}
              </div>
              <div className="flex flex-col gap-6 lg:gap-8 sm:pt-16">
                {[whoCards[1], whoCards[3], whoCards[5]].map((card, idx) => (
                  <Card key={idx} card={card} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
