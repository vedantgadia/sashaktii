import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "@/lib/animations";
import { frameworkSteps } from "./data";

export default function InnerBloomFramework() {
  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.span variants={fadeInUp} className="text-secondary font-semibold tracking-[0.3em] uppercase text-xs">
            Our 4-Step Method
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground mt-3 mb-4 leading-tight tracking-tight text-balance">
            The Inner Bloom <span className="italic text-secondary whitespace-nowrap">Framework</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            A structured yet flexible path to finding your center during the fertility journey.
          </motion.p>
        </motion.div>
      </div>

      <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 pb-4 [-webkit-overflow-scrolling:touch]">
        {frameworkSteps.map((step, idx) => (
          <div
            key={idx}
            className="relative shrink-0 w-[82%] snap-center h-[440px] rounded-3xl overflow-hidden">
            <img
              src={step.image}
              alt={step.title}
              className="absolute inset-0 w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-t ${step.color} via-foreground/20 to-transparent opacity-80`}></div>
            <div className="absolute inset-x-0 bottom-0 p-7 text-center">
              <p className="text-primary-foreground/70 font-heading text-sm tracking-[0.3em] mb-1">{step.num}</p>
              <h3 className="text-3xl font-heading text-primary-foreground mb-2">{step.title}</h3>
              <p className="text-primary-foreground/90 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden md:flex flex-row h-[600px] w-full">
        {frameworkSteps.map((step, idx) => (
          <div
            key={idx}
            className="relative flex-1 group overflow-hidden border-r border-card/20 last:border-r-0">
            <img
              src={step.image}
              alt={step.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${step.color} via-foreground/20 to-transparent opacity-80`}>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-center">
              <p className="text-primary-foreground/70 font-heading text-sm tracking-[0.3em] mb-2">{step.num}</p>
              <h3 className="text-3xl font-heading text-primary-foreground mb-3">{step.title}</h3>
              <p className="text-primary-foreground/90 mb-6 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              <Link
                to="/about#inner-bloom-framework"
                className="bg-card/20 hover:bg-card/30 backdrop-blur-sm text-primary-foreground border border-primary-foreground/50 px-6 py-2 rounded-full text-sm font-medium transition-colors">
                Find Out More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
