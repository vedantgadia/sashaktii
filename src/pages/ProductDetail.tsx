import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Download, ArrowRight, Heart, ChevronRight, Lock, Headphones, Clock, PartyPopper, Mail } from "lucide-react";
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
import LotusWatermark from "@/components/LotusWatermark";
import DownloadGateDialog from "@/components/DownloadGateDialog";
import PaymentGateDialog, { type PurchasedFile } from "@/components/PaymentGateDialog";
import ProductScene from "@/components/ProductScene";
import BrandedAssetCard from "@/components/BrandedAssetCard";
import { fadeInUp, stagger } from "@/lib/animations";
import { trackDownload } from "@/lib/analytics";
import { getProduct, type ProductItem, type ProductSection, type ProductPrice } from "@/data/products";

export default function ProductDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const product = getProduct(slug);
  const isPaid = product?.access === "paid";

  const [unlocked, setUnlocked] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [purchasedFiles, setPurchasedFiles] = useState<PurchasedFile[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!product || product.status !== "available") return;
    if (product.access === "paid") {
      // Paid: restore prior purchase from this session; never auto-open checkout.
      const stored = sessionStorage.getItem(`purchased_${product.slug}`);
      if (stored) {
        try {
          setPurchasedFiles(JSON.parse(stored) as PurchasedFile[]);
          setUnlocked(true);
        } catch {
          /* ignore malformed */
        }
      }
      return;
    }
    // Free: auto-open the email gate unless already unlocked this session.
    const alreadyUnlocked = sessionStorage.getItem(`unlocked_${product.slug}`) === "true";
    if (alreadyUnlocked) {
      setUnlocked(true);
    } else {
      const t = setTimeout(() => setGateOpen(true), 400);
      return () => clearTimeout(t);
    }
  }, [product]);

  if (!product) return <Navigate to="/404" replace />;
  if (product.status !== "available") return <Navigate to="/resources" replace />;

  const handleLockedClick = (e: React.MouseEvent) => {
    if (!unlocked) {
      e.preventDefault();
      setGateOpen(true);
    }
  };

  // Hero uses a warm illustrated ProductScene (human-centered, brand palette).

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {isPaid && product.price ? (
        <PaymentGateDialog
          open={gateOpen}
          onOpenChange={setGateOpen}
          productSlug={product.slug}
          productTitle={product.title}
          price={product.price}
          onUnlock={(files) => {
            setPurchasedFiles(files);
            setUnlocked(true);
            setShowSuccess(true);
          }}
        />
      ) : (
        <DownloadGateDialog
          open={gateOpen}
          onOpenChange={setGateOpen}
          productSlug={product.slug}
          productTitle={product.title}
          onUnlock={() => setUnlocked(true)}
        />
      )}

      {/* Post-payment success: prominent download so it's obvious what to do next */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden">
          <div className="bg-gradient-to-b from-secondary/10 to-card p-8 text-center">
            <DialogHeader>
              <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-4">
                <PartyPopper className="h-8 w-8 text-secondary" />
              </div>
              <DialogTitle className="text-2xl font-heading font-bold text-foreground">
                Payment successful!
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-relaxed pt-2">
                Your program is ready. Tap below to download it now.
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-3 mt-6">
              {purchasedFiles.map((f) => (
                <a
                  key={f.url}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackDownload({
                      productSlug: product.slug,
                      productTitle: product.title,
                      resourceLabel: f.label,
                      resourceType: "pdf",
                      fileHref: f.url,
                      source: "paid_product",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-base px-7 py-4 rounded-full shadow-md font-medium transition-opacity"
                >
                  <Download className="w-5 h-5" />
                  {purchasedFiles.length > 1 ? f.label : "Download Now"}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-5">
              <Mail className="h-3.5 w-3.5" />
              We've also emailed these links to your inbox.
            </div>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors mt-4"
            >
              Done
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Breadcrumb */}
      <div className="pt-24 md:pt-28 pb-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link to="/resources" className="hover:text-foreground transition-colors">
            Resources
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
                  {isPaid ? "Premium Program" : "Free Resource"}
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

              {isPaid && product.price && (
                <motion.div variants={fadeInUp} className="mb-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-muted-foreground line-through text-xl">₹{product.price.mrpInr}</span>
                    <span className="text-4xl font-heading font-bold text-foreground">₹{product.price.saleInr}</span>
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-bold uppercase tracking-wider">
                      {product.price.offerLabel}
                    </span>
                  </div>
                  {!unlocked && (
                    <Button
                      onClick={() => setGateOpen(true)}
                      size="lg"
                      className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 rounded-full shadow-lg"
                    >
                      Buy Now & Download <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  )}
                  <p className="text-xs text-muted-foreground mt-3">
                    Instant download · Lifetime access · Secure Razorpay payment
                  </p>
                </motion.div>
              )}

              <motion.p
                variants={fadeInUp}
                className="text-sm font-heading italic text-foreground/70"
              >
                SaShaktii · Heal Within. Create Together.
              </motion.p>
            </div>

            {/* Hero visual, warm illustrated scene */}
            <motion.div variants={fadeInUp} className="w-full max-w-sm mx-auto lg:max-w-md lg:ml-auto">
              <ProductScene
                variant={product.scene}
                className="aspect-[4/5] rounded-[2rem] shadow-xl border-8 border-card"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== SECTIONS ===== */}
      {product.sections.map((section, idx) => (
        <SectionRenderer
          key={section.id}
          section={section}
          productSlug={product.slug}
          productTitle={product.title}
          alternateBg={idx % 2 === 0}
          unlocked={unlocked}
          onLockedClick={handleLockedClick}
          isPaid={isPaid}
          price={product.price}
          purchasedFiles={purchasedFiles}
          onBuy={() => setGateOpen(true)}
        />
      ))}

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
                desc: "Try one tool this week. Small, gentle, no big shift needed.",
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
            If these guides open something up, let's talk. A gentle, no-pressure call.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-10 py-7 rounded-full shadow-2xl"
          >
            <Link to="/emotional-mapping-call">
              Book a Call <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ============ SECTION RENDERER ============

type PaidCtx = {
  isPaid: boolean;
  price?: ProductPrice;
  purchasedFiles: PurchasedFile[];
  onBuy: () => void;
};

function SectionRenderer({
  section,
  productSlug,
  productTitle,
  alternateBg,
  unlocked,
  onLockedClick,
  isPaid,
  price,
  purchasedFiles,
  onBuy,
}: {
  section: ProductSection;
  productSlug: string;
  productTitle: string;
  alternateBg: boolean;
  unlocked: boolean;
  onLockedClick: (e: React.MouseEvent) => void;
} & PaidCtx) {
  const bgClass = alternateBg ? "bg-muted" : "bg-background";
  const hasHeader = section.eyebrow || section.heading || section.subheading;
  const paid: PaidCtx = { isPaid, price, purchasedFiles, onBuy };

  return (
    <section className={`py-16 md:py-20 ${bgClass} px-4`}>
      <div className="max-w-6xl mx-auto">
        {hasHeader && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14 max-w-3xl mx-auto"
          >
            {section.eyebrow && (
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4"
              >
                {section.eyebrow}
              </motion.p>
            )}
            {section.heading && (
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl lg:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance"
              >
                {section.heading}
              </motion.h2>
            )}
            {section.subheading && (
              <motion.p
                variants={fadeInUp}
                className="text-muted-foreground text-base md:text-lg leading-relaxed"
              >
                {section.subheading}
              </motion.p>
            )}
          </motion.div>
        )}

        {section.layout === "feature" ? (
          <div className="space-y-16 md:space-y-24">
            {section.items.map((item, i) => (
              <FeatureCard
                key={i}
                item={item}
                productSlug={productSlug}
                productTitle={productTitle}
                imageLeft={i % 2 === 0}
                showBadge={section.items.length > 1 || !!item.badgeLabel}
                unlocked={unlocked}
                onLockedClick={onLockedClick}
                paid={paid}
              />
            ))}
          </div>
        ) : (() => {
            // Both bonus cards and audios sit in a uniform 3-col grid.
            // Audios use landscape thumbnails; bonus cards use compact square thumbnails.
            const isAudioSection = section.items.every((it) => !!it.duration);
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {section.items.map((item, i) => (
                  <GridCard
                    key={i}
                    item={item}
                    productSlug={productSlug}
                    productTitle={productTitle}
                    orientation={isAudioSection ? "landscape" : "portrait"}
                    unlocked={unlocked}
                    onLockedClick={onLockedClick}
                    paid={paid}
                  />
                ))}
              </div>
            );
          })()}
      </div>
    </section>
  );
}

// ============ FEATURE CARD (large, alternating) ============

function FeatureCard({
  item,
  productSlug,
  productTitle,
  imageLeft,
  showBadge,
  unlocked,
  onLockedClick,
  paid,
}: {
  item: ProductItem;
  productSlug: string;
  productTitle: string;
  imageLeft: boolean;
  showBadge: boolean;
  unlocked: boolean;
  onLockedClick: (e: React.MouseEvent) => void;
  paid: PaidCtx;
}) {
  const accent = item.accent ?? "secondary";
  const accentBg = accent === "secondary" ? "bg-secondary" : "bg-primary";
  const accentText = accent === "secondary" ? "text-secondary" : "text-primary";
  const accentBg10 = accent === "secondary" ? "bg-secondary/10" : "bg-primary/10";
  const accentBorder = accent === "secondary" ? "border-secondary/20" : "border-primary/20";
  const bulletsHeading = item.bulletsHeading ?? "Inside you'll find";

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
      {/* Image, warm illustrated scene */}
      <motion.div variants={fadeInUp} className="lg:[direction:ltr]">
        {item.sceneVariant ? (
          <ProductScene
            variant={item.sceneVariant}
            className="aspect-[4/5] rounded-3xl shadow-2xl border-8 border-card"
          />
        ) : item.thumbnail ? (
          <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-card">
            <img src={item.thumbnail} alt={item.title} className="w-full h-auto" />
          </div>
        ) : (
          <div className={`relative rounded-3xl overflow-hidden shadow-2xl ${accentBg} aspect-[4/5] flex items-center justify-center p-10`}>
            <LotusWatermark className="absolute inset-0 w-full h-full opacity-15 [&_*]:!text-primary-foreground" />
            <h3 className="relative text-3xl md:text-4xl font-heading text-primary-foreground text-center leading-tight">
              {item.title}
            </h3>
          </div>
        )}
      </motion.div>

      {/* Content */}
      <motion.div variants={fadeInUp} className="lg:[direction:ltr]">
        {showBadge && item.badgeLabel && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${accentBg10} border ${accentBorder} mb-5`}
          >
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.25em] ${accentText}`}
            >
              {item.badgeLabel}
            </span>
          </div>
        )}
        <h2 className="text-3xl md:text-4xl font-heading text-foreground leading-tight tracking-tight mb-3 text-balance">
          {item.title}
        </h2>
        {item.oneLiner && (
          <p
            className={`text-base md:text-lg font-heading italic ${accentText} leading-snug mb-6 text-balance`}
          >
            {item.oneLiner}
          </p>
        )}

        <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
          {item.intro && <p>{item.intro}</p>}
          {item.body && <p className="text-foreground font-medium">{item.body}</p>}
        </div>

        {item.bullets && item.bullets.length > 0 && (
          <>
            <p className="text-xs font-semibold text-foreground tracking-[0.2em] uppercase mb-3">
              {bulletsHeading}
            </p>
            <ul className="space-y-2.5 mb-7">
              {item.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-foreground/85 leading-relaxed"
                >
                  <Check className={`w-5 h-5 ${accentText} shrink-0 mt-0.5`} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {item.whenToUse && item.whenToUse.length > 0 && (
          <>
            <p className="text-xs font-semibold text-foreground tracking-[0.2em] uppercase mb-3">
              When to use it
            </p>
            <ul className="space-y-2.5 mb-7">
              {item.whenToUse.map((w, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-foreground/85 leading-relaxed"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${accentBg} shrink-0 mt-2.5`}
                  />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {item.closing && (
          <p className="text-sm md:text-base font-heading italic text-muted-foreground mb-8 leading-relaxed text-balance">
            {item.closing}
          </p>
        )}

        <DownloadButton
          item={item}
          productSlug={productSlug}
          productTitle={productTitle}
          unlocked={unlocked}
          onLockedClick={onLockedClick}
          size="large"
          paid={paid}
        />
      </motion.div>
    </motion.div>
  );
}

// ============ GRID CARD (compact, used for bonus cards and audios) ============

function GridCard({
  item,
  productSlug,
  productTitle,
  orientation = "portrait",
  unlocked,
  onLockedClick,
  paid,
}: {
  item: ProductItem;
  productSlug: string;
  productTitle: string;
  orientation?: "portrait" | "landscape";
  unlocked: boolean;
  onLockedClick: (e: React.MouseEvent) => void;
  paid: PaidCtx;
}) {
  const accent = item.accent ?? "secondary";
  const accentText = accent === "secondary" ? "text-secondary" : "text-primary";
  const isAudio = item.duration !== undefined;
  const aspectClass = orientation === "landscape" ? "aspect-[16/9]" : "aspect-square";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5 }}
      className="group bg-card rounded-3xl overflow-hidden border border-border/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {(item.assetVariant || item.thumbnail) && (
        <div className={`relative ${aspectClass} overflow-hidden`}>
          {item.assetVariant ? (
            <BrandedAssetCard
              variant={item.assetVariant}
              orientation={orientation}
              className="absolute inset-0"
            />
          ) : (
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          )}
          {item.duration && (
            <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-foreground/80 text-background text-[10px] font-semibold tracking-wide backdrop-blur-sm">
              <Clock className="w-3 h-3" /> {item.duration}
            </span>
          )}
          {!item.available && (
            <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center backdrop-blur-[2px]">
              <span className="px-3 py-1.5 rounded-full bg-card/95 text-foreground text-[10px] font-bold uppercase tracking-widest">
                Coming Soon
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {item.badgeLabel && (
          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${accentText} mb-2`}>
            {item.badgeLabel}
          </p>
        )}
        <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2 leading-tight">
          {item.title}
        </h3>
        {item.oneLiner && (
          <p className={`text-sm font-heading italic ${accentText} leading-snug mb-3`}>
            {item.oneLiner}
          </p>
        )}
        {item.body && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.body}</p>
        )}
        {item.whenToUseInline && (
          <div className="rounded-xl bg-muted/60 border border-border/40 p-3 mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground mb-1">
              Use when
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.whenToUseInline}
            </p>
          </div>
        )}

        <div className="mt-auto pt-2">
          <DownloadButton
            item={item}
            productSlug={productSlug}
            productTitle={productTitle}
            unlocked={unlocked}
            onLockedClick={onLockedClick}
            size="compact"
            isAudio={isAudio}
            paid={paid}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ============ DOWNLOAD BUTTON ============

function DownloadButton({
  item,
  productSlug,
  productTitle,
  unlocked,
  onLockedClick,
  size,
  isAudio = false,
  paid,
}: {
  item: ProductItem;
  productSlug: string;
  productTitle: string;
  unlocked: boolean;
  onLockedClick: (e: React.MouseEvent) => void;
  size: "large" | "compact";
  isAudio?: boolean;
  paid: PaidCtx;
}) {
  const accent = item.accent ?? "secondary";
  const accentBg = accent === "secondary" ? "bg-secondary" : "bg-primary";
  const sizeClasses =
    size === "large"
      ? "text-base px-7 py-4 rounded-full"
      : "text-sm px-5 py-3 rounded-full w-full justify-center";

  if (!item.available) {
    return (
      <div
        className={`inline-flex items-center gap-2 bg-muted text-muted-foreground ${sizeClasses} font-medium border border-border/50`}
      >
        {isAudio ? <Headphones className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
        {item.comingSoonNote ?? "Coming Soon"}
      </div>
    );
  }

  if (!item.file) return null;

  // ---- Paid product download ----
  if (paid.isPaid) {
    if (paid.purchasedFiles.length > 0) {
      return (
        <div className="flex flex-col gap-3">
          {paid.purchasedFiles.map((f) => (
            <a
              key={f.url}
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackDownload({
                  productSlug,
                  productTitle,
                  resourceLabel: f.label,
                  resourceType: item.file!.type,
                  fileHref: item.file!.storagePath ?? f.url,
                  source: "paid_product",
                })
              }
              className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground ${sizeClasses} shadow-md font-medium transition-opacity`}
            >
              <Download className={size === "large" ? "w-5 h-5" : "w-4 h-4"} />
              {f.label}
            </a>
          ))}
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={paid.onBuy}
        className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground ${sizeClasses} shadow-md font-medium transition-opacity`}
      >
        <Lock className={size === "large" ? "w-5 h-5" : "w-4 h-4"} />
        {paid.price ? `Buy Now · ₹${paid.price.saleInr}` : "Buy Now"}
      </button>
    );
  }

  if (unlocked) {
    return (
      <a
        href={item.file.href}
        download
        onClick={() =>
          trackDownload({
            productSlug,
            productTitle,
            resourceLabel: item.file!.label,
            resourceType: item.file!.type,
            fileHref: item.file!.href ?? "",
            source: "product_detail",
          })
        }
        className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground ${sizeClasses} shadow-md font-medium transition-opacity`}
      >
        <Download className={size === "large" ? "w-5 h-5" : "w-4 h-4"} />
        {item.file.label}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onLockedClick}
      className={`inline-flex items-center gap-2.5 ${accentBg} hover:opacity-90 text-secondary-foreground ${sizeClasses} shadow-md font-medium transition-opacity`}
    >
      <Lock className={size === "large" ? "w-5 h-5" : "w-4 h-4"} />
      {item.file.label}
    </button>
  );
}
