import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Download, ArrowRight, Heart, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LotusWatermark from "@/components/LotusWatermark";
import DownloadGateDialog from "@/components/DownloadGateDialog";
import { fadeInUp, stagger } from "@/lib/animations";
import { getProduct, type ProductPart } from "@/data/products";

export default function ProductDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const product = getProduct(slug);

  const [unlocked, setUnlocked] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);

  useEffect(() => {
    if (!product || product.status !== "available") return;
    const alreadyUnlocked = sessionStorage.getItem(`unlocked_${product.slug}`) === "true";
    if (alreadyUnlocked) {
      setUnlocked(true);
    } else {
      // Auto-open modal on landing
      const t = setTimeout(() => setGateOpen(true), 400);
      return () => clearTimeout(t);
    }
  }, [product]);

  if (!product) return <Navigate to="/404" replace />;
  if (product.status !== "available") return <Navigate to="/free-resources" replace />;

  const handleDownloadClick = (e: React.MouseEvent, href: string) => {
    if (!unlocked) {
      e.preventDefault();
      setGateOpen(true);
      return;
    }
    // Browser handles the download natively via the anchor
    void href;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <DownloadGateDialog
        open={gateOpen}
        onOpenChange={setGateOpen}
        productSlug={product.slug}
        productTitle={product.title}
        onUnlock={() => setUnlocked(true)}
      />

      {/* Breadcrumb */}
      <div className="pt-24 md:pt-28 pb-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link to="/free-resources" className="hover:text-foreground transition-colors">
            Free Resources
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">{product.shortTitle}</span>
        </div>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative py-12 md:py-20 px-4 overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.04] pointer-events-none -translate-x-1/3">
          <LotusWatermark className="w-[600px] h-[600px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <div>
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6"
              >
                <Heart className="w-4 h-4 text-secondary" fill="currentColor" />
                <span className="text-xs font-semibold uppercase tracking-widest text-secondary">
                  Free Resource
                </span>
              </motion.div>
              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-heading text-foreground leading-[1.1] tracking-tight mb-5 text-balance"
              >
                {product.title}
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-secondary font-heading italic leading-snug mb-6 text-balance"
              >
                {product.tagline}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
              >
                {product.heroBlurb}
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 mb-8">
                {product.badges.map((b) => (
                  <span
                    key={b}
                    className="px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide border border-primary/15"
                  >
                    {b}
                  </span>
                ))}
              </motion.div>
              <motion.p
                variants={fadeInUp}
                className="text-sm font-heading italic text-foreground/70"
              >
                SaShaktii · Heal Within. Create Together.
              </motion.p>
            </div>

            {/* Diptych of part thumbnails */}
            <motion.div
              variants={fadeInUp}
              className="relative h-[420px] md:h-[500px] hidden lg:block"
            >
              <div className="absolute top-4 left-0 w-[60%] rotate-[-4deg] shadow-2xl rounded-2xl overflow-hidden border-8 border-card">
                <img
                  src={product.parts[0].thumbnail}
                  alt={product.parts[0].title}
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[60%] rotate-[4deg] shadow-2xl rounded-2xl overflow-hidden border-8 border-card">
                <img
                  src={product.parts[1].thumbnail}
                  alt={product.parts[1].title}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            {/* Mobile: single stacked thumbnail */}
            <motion.div variants={fadeInUp} className="lg:hidden">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-card max-w-md mx-auto">
                <img
                  src={product.parts[0].thumbnail}
                  alt={product.parts[0].title}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== PARTS ===== */}
      <section className="py-16 md:py-20 bg-muted px-4">
        <div className="max-w-6xl mx-auto space-y-16 md:space-y-24">
          {product.parts.map((part, i) => (
            <PartCard
              key={part.num}
              part={part}
              imageLeft={i % 2 === 0}
              unlocked={unlocked}
              onDownloadClick={handleDownloadClick}
            />
          ))}
        </div>
      </section>

      {/* ===== HOW TO USE ===== */}
      <section className="py-16 md:py-20 bg-background px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-primary tracking-[0.3em] uppercase mb-4"
            >
              How to Use This
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance"
            >
              Three Gentle <span className="italic text-secondary whitespace-nowrap">Steps.</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Take it at your pace. Read together or apart. Come back to it whenever you need.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4"
          >
            {[
              {
                num: "01",
                title: "Read",
                desc: "Set aside a quiet 20 minutes. Read it through once, without the pressure to do anything yet.",
              },
              {
                num: "02",
                title: "Reflect",
                desc: "Notice what feels true for you. Mark the lines that land. There's no right answer.",
              },
              {
                num: "03",
                title: "Connect",
                desc: "Try one tool with your partner this week. Small, gentle, no big conversation needed.",
              },
            ].map((step) => (
              <motion.div
                key={step.num}
                variants={fadeInUp}
                className="relative bg-card rounded-3xl p-7 border border-border/40 shadow-sm text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary text-secondary-foreground font-heading text-2xl font-semibold mb-5 mx-auto shadow-lg">
                  {step.num}
                </div>
                <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== NEXT STEP CTA ===== */}
      <section className="relative py-16 md:py-20 bg-primary text-primary-foreground overflow-hidden px-4">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1] pointer-events-none">
          <LotusWatermark className="w-[500px] h-[500px] [&_*]:!text-primary-foreground" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading mb-5 leading-tight tracking-tight text-balance">
            When you're ready for the next step,{" "}
            <span className="italic opacity-95">we're here.</span>
          </h2>
          <p className="text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed opacity-90">
            If these guides open something up — let's talk. A free, no-pressure call.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-10 py-7 rounded-full shadow-2xl"
          >
            <Link to="/emotional-mapping-call">
              Book a Free Call <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function PartCard({
  part,
  imageLeft,
  unlocked,
  onDownloadClick,
}: {
  part: ProductPart;
  imageLeft: boolean;
  unlocked: boolean;
  onDownloadClick: (e: React.MouseEvent, href: string) => void;
}) {
  const accent = part.accent;
  const accentBg = accent === "secondary" ? "bg-secondary" : "bg-primary";
  const accentText = accent === "secondary" ? "text-secondary" : "text-primary";
  const accentBg10 = accent === "secondary" ? "bg-secondary/10" : "bg-primary/10";
  const accentBorder = accent === "secondary" ? "border-secondary/20" : "border-primary/20";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        imageLeft ? "" : "lg:[direction:rtl]"
      }`}
    >
      {/* Image */}
      <motion.div variants={fadeInUp} className="lg:[direction:ltr]">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-card">
          <img src={part.thumbnail} alt={part.title} className="w-full h-auto" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div variants={fadeInUp} className="lg:[direction:ltr]">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${accentBg10} border ${accentBorder} mb-5`}
        >
          <span
            className={`text-[11px] font-bold uppercase tracking-[0.25em] ${accentText}`}
          >
            {part.badgeLabel}
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-heading text-foreground leading-tight tracking-tight mb-3 text-balance">
          {part.title}
        </h2>
        <p
          className={`text-base md:text-lg font-heading italic ${accentText} leading-snug mb-6 text-balance`}
        >
          {part.oneLiner}
        </p>

        <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
          <p>{part.intro}</p>
          <p className="text-foreground font-medium">{part.body}</p>
        </div>

        <p className="text-xs font-semibold text-foreground tracking-[0.2em] uppercase mb-3">
          Inside you'll find
        </p>
        <ul className="space-y-2.5 mb-7">
          {part.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-foreground/85 leading-relaxed">
              <Check className={`w-5 h-5 ${accentText} shrink-0 mt-0.5`} />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {part.closing && (
          <p className="text-sm md:text-base font-heading italic text-muted-foreground mb-8 leading-relaxed text-balance">
            {part.closing}
          </p>
        )}

        {unlocked ? (
          <a
            href={part.file.href}
            download
            onClick={(e) => onDownloadClick(e, part.file.href)}
            className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground text-base px-7 py-4 rounded-full shadow-lg font-medium transition-opacity`}
          >
            <Download className="w-5 h-5" />
            {part.file.label}
          </a>
        ) : (
          <button
            type="button"
            onClick={(e) => onDownloadClick(e, part.file.href)}
            className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground text-base px-7 py-4 rounded-full shadow-lg font-medium transition-opacity`}
          >
            <Lock className="w-5 h-5" />
            {part.file.label}
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
