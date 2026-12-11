import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface CalendlyEmbedProps {
  url?: string;
  title?: string;
  subtitle?: string;
}

const CalendlyEmbed = ({
  url = "https://calendly.com/hello-sashaktii/60min",
  title = "Book Your Call",
  subtitle = "Pick a time that works best for you.",
}: CalendlyEmbedProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      className="w-full"
    >
      {title && (
        <div className="text-center mb-6">
          <h3 className="text-2xl font-heading font-bold text-foreground mb-2">{title}</h3>
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </div>
      )}
      <div
        ref={containerRef}
        className="calendly-inline-widget rounded-2xl overflow-hidden border border-border/50"
        data-url={url}
        style={{ minWidth: "320px", height: "700px" }}
      />
    </motion.div>
  );
};

export default CalendlyEmbed;
