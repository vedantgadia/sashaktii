import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Heart, Send, Lock, Headphones, Clock, Download } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import heroArches from "@/assets/toolkit-hero-arches.jpg";
import { products, type Product, type ProductItem, getStandaloneAudios } from "@/data/products";
import BrandedVisual from "@/components/BrandedVisual";
import BrandedAssetCard from "@/components/BrandedAssetCard";
import DownloadGateDialog from "@/components/DownloadGateDialog";

const FreeResources = () => {
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const [gateOpen, setGateOpen] = useState(false);
  const [gateContext, setGateContext] = useState<{ slug: string; title: string } | null>(null);
  const [unlockedSlugs, setUnlockedSlugs] = useState<Set<string>>(new Set());

  const audios = getStandaloneAudios();

  // Hydrate unlocked state from sessionStorage on mount
  useEffect(() => {
    const next = new Set<string>();
    products.forEach((p) => {
      if (sessionStorage.getItem(`unlocked_${p.slug}`) === "true") next.add(p.slug);
    });
    setUnlockedSlugs(next);
  }, []);

  const openNotifyFor = (product: Product) => {
    setNotifyProduct(product);
    setNotifyOpen(true);
  };

  const openGateFor = (slug: string, title: string) => {
    setGateContext({ slug, title });
    setGateOpen(true);
  };

  const markUnlocked = (slug: string) => {
    setUnlockedSlugs((prev) => {
      const next = new Set(prev);
      next.add(slug);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="pt-20 md:pt-24 relative overflow-hidden min-h-[70vh] flex items-center justify-center">
        <img src={heroArches} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />

        <div className="container mx-auto max-w-4xl relative z-10 px-4 py-16 md:py-24 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-card/90 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-border/50"
            >
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-xs font-semibold text-foreground tracking-widest uppercase">
                Free Resources
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-card leading-[1.1] tracking-tight mb-6 text-balance"
            >
              Gentle tools for the{" "}
              <span className="italic text-secondary whitespace-nowrap">fertility journey.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-base md:text-lg text-card/90 max-w-2xl mx-auto leading-relaxed mb-2"
            >
              Free workbooks, guides, and rituals crafted by Archana to hold you through every step
              — without overwhelm, without pressure.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ===== PRODUCT LISTING ===== */}
      <section className="py-16 md:py-24 px-4 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 translate-y-1/4">
          <LotusWatermark className="w-[500px] h-[500px]" />
        </div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4"
            >
              ✦ Choose Your Starting Point
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance"
            >
              Begin with what feels{" "}
              <span className="italic text-secondary whitespace-nowrap">most needed.</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground max-w-xl mx-auto text-lg"
            >
              Each guide is free, designed to be used at your own pace.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onNotify={() => openNotifyFor(product)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== QUICK AUDIOS ===== */}
      {audios.length > 0 && (
        <section className="py-16 md:py-20 px-4 bg-muted relative overflow-hidden">
          <div className="absolute top-0 left-0 opacity-[0.04] pointer-events-none -translate-x-1/4 -translate-y-1/4">
            <LotusWatermark className="w-[500px] h-[500px]" />
          </div>
          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="text-center mb-12"
            >
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold text-primary tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2"
              >
                <Headphones className="w-4 h-4" /> Guided Audios
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance"
              >
                Press play when{" "}
                <span className="italic text-secondary whitespace-nowrap">words are too much.</span>
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg"
              >
                Language-based inductions for the hardest moments — download any of them on their own.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
            >
              {audios.map(({ item, parentSlug, parentTitle }) => (
                <AudioTile
                  key={item.title}
                  item={item}
                  unlocked={unlockedSlugs.has(parentSlug)}
                  onLockedClick={() => openGateFor(parentSlug, parentTitle)}
                  parentSlug={parentSlug}
                />
              ))}
            </motion.div>
          </div>
        </section>
      )}

      <NotifyMeDialog
        open={notifyOpen}
        onOpenChange={setNotifyOpen}
        product={notifyProduct}
      />

      {gateContext && (
        <DownloadGateDialog
          open={gateOpen}
          onOpenChange={setGateOpen}
          productSlug={gateContext.slug}
          productTitle={gateContext.title}
          onUnlock={() => markUnlocked(gateContext.slug)}
        />
      )}

      <Footer />
    </div>
  );
};

function ProductCard({ product, onNotify }: { product: Product; onNotify: () => void }) {
  const isAvailable = product.status === "available";

  const card = (
    <motion.div
      variants={fadeInUp}
      className={`group relative bg-card rounded-3xl overflow-hidden border border-border/40 shadow-md transition-all duration-300 h-full flex flex-col ${
        isAvailable ? "hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1.5" : ""
      }`}
    >
      {/* Branded visual */}
      <div
        className={`relative aspect-[16/10] overflow-hidden transition-transform duration-500 ${
          isAvailable ? "group-hover:scale-[1.02]" : ""
        }`}
      >
        <BrandedVisual slug={product.slug} size="tile" className="h-full w-full" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((b) => {
            const isFree = b === "Free";
            const isComingSoon = b === "Coming Soon";
            return (
              <span
                key={b}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  isFree
                    ? "bg-secondary text-secondary-foreground shadow-sm"
                    : isComingSoon
                    ? "bg-foreground/80 text-background backdrop-blur-sm"
                    : "bg-card/90 text-foreground backdrop-blur-sm shadow-sm"
                }`}
              >
                {b}
              </span>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-7 flex-1 flex flex-col">
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2 leading-tight">
          {product.title}
        </h3>
        <p className="text-sm font-heading italic text-secondary mb-4">{product.tagline}</p>
        <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">
          {product.oneLiner}
        </p>

        {isAvailable ? (
          <div className="inline-flex items-center text-foreground font-semibold text-sm">
            Explore the toolkit{" "}
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onNotify();
            }}
            className="inline-flex items-center gap-2 text-secondary font-semibold text-sm hover:gap-3 transition-all"
          >
            <Heart className="w-4 h-4" /> Notify me when ready
          </button>
        )}
      </div>
    </motion.div>
  );

  return isAvailable ? (
    <Link to={`/free-resources/${product.slug}`} className="block h-full">
      {card}
    </Link>
  ) : (
    <div className="h-full">{card}</div>
  );
}

function NotifyMeDialog({
  open,
  onOpenChange,
  product,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}) {
  const [form, setForm] = useState({ full_name: "", email: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !form.full_name.trim() || !form.email.trim()) return;
    setSubmitting(true);

    const source = `${product.slug}_interest`;
    const { error } = await supabase.from("toolkit_interests").insert({
      email: form.email.trim(),
      full_name: form.full_name.trim(),
      phone: "",
      source,
    });

    setSubmitting(false);
    if (error) {
      if (error.code === "23505") {
        toast.success("You're already on the list! We'll notify you. 💛");
      } else {
        toast.error("Something went wrong. Please try again.");
        return;
      }
    } else {
      toast.success("You're on the list! We'll let you know when it's ready. 💛");
    }
    setForm({ full_name: "", email: "" });
    onOpenChange(false);
  };

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        <div className="bg-gradient-to-b from-secondary/10 to-card p-8">
          <DialogHeader className="text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-secondary" fill="currentColor" />
            </div>
            <DialogTitle className="text-xl font-heading font-bold text-foreground">
              Be the first to know
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
              We'll send <span className="font-medium text-foreground">{product.title}</span> the
              moment it's ready.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your full name"
              maxLength={200}
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
              required
            />
            <input
              type="email"
              placeholder="your@email.com"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
              required
            />
            <Button
              type="submit"
              size="lg"
              className="w-full py-5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/90"
              disabled={submitting}
            >
              <Send className="mr-2 h-4 w-4" />
              {submitting ? "Adding you..." : "Notify Me"}
            </Button>
            <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
              <Lock className="h-3 w-3" /> No spam. Just a gentle nudge.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AudioTile({
  item,
  unlocked,
  onLockedClick,
  parentSlug,
}: {
  item: ProductItem;
  unlocked: boolean;
  onLockedClick: () => void;
  parentSlug: string;
}) {
  if (!item.file) return null;
  const accent = item.accent ?? "primary";
  const accentBg = accent === "primary" ? "bg-primary" : "bg-secondary";

  return (
    <motion.div
      variants={fadeInUp}
      className="group bg-card rounded-3xl overflow-hidden border border-border/40 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {item.assetVariant ? (
          <BrandedAssetCard variant={item.assetVariant} className="absolute inset-0" />
        ) : item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : null}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-card/90 text-foreground text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm flex items-center gap-1">
            <Headphones className="w-3 h-3" /> Audio
          </span>
        </div>
        {item.duration && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-foreground/80 text-background text-[10px] font-semibold tracking-wide backdrop-blur-sm">
            <Clock className="w-3 h-3" /> {item.duration}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        {item.badgeLabel && (
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-2">
            {item.badgeLabel}
          </p>
        )}
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2 leading-tight">
          {item.title}
        </h3>
        {item.oneLiner && (
          <p className="text-sm font-heading italic text-secondary leading-snug mb-4 line-clamp-3">
            {item.oneLiner}
          </p>
        )}
        {item.whenToUseInline && (
          <p className="text-xs text-muted-foreground leading-relaxed mb-5 line-clamp-2">
            <span className="font-semibold uppercase tracking-wider text-foreground/70">Use when:</span>{" "}
            {item.whenToUseInline}
          </p>
        )}

        <div className="mt-auto">
          {unlocked ? (
            <a
              href={item.file.href}
              download
              className={`inline-flex w-full items-center justify-center gap-2 ${accentBg} hover:opacity-90 text-secondary-foreground text-sm px-5 py-3 rounded-full shadow-md font-medium transition-opacity`}
            >
              <Download className="w-4 h-4" />
              Download Audio
            </a>
          ) : (
            <button
              type="button"
              onClick={onLockedClick}
              className={`inline-flex w-full items-center justify-center gap-2 ${accentBg} hover:opacity-90 text-secondary-foreground text-sm px-5 py-3 rounded-full shadow-md font-medium transition-opacity`}
            >
              <Lock className="w-4 h-4" />
              Download Audio
            </button>
          )}
          <p className="text-[10px] text-muted-foreground text-center mt-2.5">
            Part of the <Link to={`/free-resources/${parentSlug}`} className="text-secondary hover:underline">Two-Week Wait Kit</Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default FreeResources;
