import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";
import { services } from "./data";

export default function Services() {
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
            Where to Start
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance">
            Three Ways to <span className="italic text-secondary whitespace-nowrap">Begin</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take back control of what you can: your mind, your emotions and your month.
          </motion.p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="group relative bg-card rounded-3xl p-8 shadow-md border border-border/30 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1.5 transition-all duration-300">
              <div className={`absolute top-5 right-5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${service.badgeBg}`}>
                {service.badge}
              </div>
              <div className="w-14 h-14 bg-secondary/10 group-hover:bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                <service.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-3 leading-relaxed">{service.desc}</p>
              <p className="text-xs text-secondary font-medium mb-6">{service.note}</p>
              <Link
                to={service.path}
                className="inline-flex items-center text-foreground font-semibold hover:text-secondary transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
