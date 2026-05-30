import { motion } from "framer-motion";

const bubbles = [
  { text: "My body feels betrayed.", featured: true },
  { text: "I'm scared to hope again.", featured: true },
  { text: "I don't recognize myself.", featured: true },
  { text: "I feel like I'm failing.", featured: true },
  { text: "I keep blaming myself.", featured: false },
  { text: "Everyone around me is pregnant.", featured: false },
  { text: "I'm tired of being strong.", featured: false },
  { text: "No one truly understands.", featured: false },
];

export default function YouAreNotAlone() {
  return (
    <section className="py-16 md:py-20 bg-card relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4">
          You Are Not Alone
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-heading text-foreground mb-12 leading-tight tracking-tight text-balance">
          If any of these feel familiar, you're in the{" "}
          <span className="italic text-secondary whitespace-nowrap">right place.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:flex md:flex-wrap items-center justify-center gap-3 md:gap-4 max-w-3xl mx-auto">
          {bubbles.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`px-4 md:px-5 py-2.5 rounded-full shadow-sm border ${
                item.featured
                  ? "bg-gradient-to-r from-secondary/15 to-secondary/20 border-secondary/20 md:scale-105"
                  : "bg-gradient-to-r from-primary/5 to-primary/10 border-primary/10"
              }`}>
              <p className={`font-medium text-xs md:text-sm leading-snug ${item.featured ? "text-foreground" : "text-muted-foreground"}`}>
                "{item.text}"
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-primary font-heading italic text-xl md:text-2xl mt-12">
          You don't have to feel this way forever.
        </motion.p>
      </div>
    </section>
  );
}
