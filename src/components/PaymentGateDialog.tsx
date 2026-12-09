import { useState } from "react";
import { ShieldCheck, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { countryCodes } from "@/lib/countryCodes";
import { saveLead } from "@/lib/analytics";
import type { ProductPrice } from "@/data/products";

export type PurchasedFile = { label: string; url: string };

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productSlug: string;
  productTitle: string;
  price: ProductPrice;
  onUnlock: (files: PurchasedFile[]) => void;
  /** "download" (default) gates a file; "call" gates a Calendly booking. */
  mode?: "download" | "call";
  /** Prefill the form so returning/known visitors don't re-type. */
  initialValues?: { name?: string; email?: string; phone?: string; countryCode?: string };
  /** Call mode only: the refund/terms line shown under the heading. */
  callTermsNote?: string;
};

// Razorpay checkout is loaded on demand (no global script tag).
function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function PaymentGateDialog({
  open,
  onOpenChange,
  productSlug,
  productTitle,
  price,
  onUnlock,
  mode = "download",
  initialValues,
  callTermsNote,
}: Props) {
  const [form, setForm] = useState({
    full_name: initialValues?.name ?? "",
    email: initialValues?.email ?? "",
  });
  const [phone, setPhone] = useState(initialValues?.phone ?? "");
  const [countryCode, setCountryCode] = useState(initialValues?.countryCode ?? "+91");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const isCall = mode === "call";
  const hasDiscount = price.mrpInr > price.saleInr;
  const copy = isCall
    ? {
        heading: "Confirm your booking",
        description: `${productTitle}. Pay ₹${price.saleInr.toLocaleString("en-IN")}, then choose your slot.${
          callTermsNote ? ` ${callTermsNote}` : ""
        }`,
        cta: `Pay ₹${price.saleInr.toLocaleString("en-IN")} & Choose My Slot`,
        submitting: "Opening secure checkout...",
        reassurance: "Secure payment via Razorpay · UPI, cards, netbanking",
        success: "Payment received. Now choose your slot. 💛",
      }
    : {
        heading: "Complete your purchase",
        description: `${productTitle}. Instant download, lifetime access.`,
        cta: `Pay ₹${price.saleInr} & Download`,
        submitting: "Opening secure checkout...",
        reassurance: "Secure payment via Razorpay · UPI, cards, netbanking",
        success: "Payment successful. Your downloads are ready. 💛",
      };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || !phone.trim()) return;
    setSubmitting(true);

    const name = form.full_name.trim();
    const email = form.email.trim();
    const fullPhone = `${countryCode} ${phone.trim()}`;

    try {
      const { data: order, error } = await supabase.functions.invoke("razorpay-create-order", {
        body: { productSlug, name, email, phone: fullPhone },
      });
      if (error || !order?.orderId) {
        // Surface the real server reason to the console for debugging.
        // (Supabase hides the function's error body inside error.context.)
        let detail = error?.message ?? "no order returned";
        try {
          const ctx = (error as unknown as { context?: Response })?.context;
          if (ctx && typeof ctx.json === "function") {
            const body = await ctx.json();
            if (body?.error) detail = body.error;
          }
        } catch {
          /* ignore */
        }
        console.error("razorpay-create-order failed:", detail);
        toast.error("Payment could not start yet. Please try again in a moment.");
        setSubmitting(false);
        return;
      }

      const ready = await loadRazorpay();
      if (!ready) {
        toast.error("Payment could not load. Check your connection and try again.");
        setSubmitting(false);
        return;
      }

      saveLead({ email, name });

      const openCheckout = () => {
        const rzp = new (window as unknown as { Razorpay: new (o: unknown) => { open: () => void; on: (e: string, cb: () => void) => void } }).Razorpay({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: "SaShaktii",
          description: productTitle,
          order_id: order.orderId,
          prefill: { name, email, contact: fullPhone },
          theme: { color: "#C44779" },
          handler: async (resp: {
            razorpay_payment_id: string;
            razorpay_order_id: string;
            razorpay_signature: string;
          }) => {
            const { data: verified, error: vErr } = await supabase.functions.invoke(
              "razorpay-verify-payment",
              {
                body: {
                  orderId: resp.razorpay_order_id,
                  paymentId: resp.razorpay_payment_id,
                  signature: resp.razorpay_signature,
                },
              },
            );
            // Download products return { files }; call bookings return { booking: true }.
            if (vErr || (!verified?.files && !verified?.booking)) {
              toast.error("Payment received but confirming failed. Please check your email.");
              setSubmitting(false);
              return;
            }
            const files = (verified.files ?? []) as PurchasedFile[];
            sessionStorage.setItem(`purchased_${productSlug}`, JSON.stringify(files));
            onUnlock(files);
            setSubmitting(false);
            toast.success(copy.success);
          },
          modal: { ondismiss: () => setSubmitting(false) },
        });
        rzp.on("payment.failed", () => {
          toast.error("Payment did not go through. No money was deducted. Please try again.");
          setSubmitting(false);
        });
        rzp.open();
      };

      // Close our Radix dialog FIRST so its focus trap and pointer-events lock
      // don't fight the Razorpay checkout modal. Give Radix a tick to release
      // focus before opening Razorpay.
      onOpenChange(false);
      setTimeout(openCheckout, 250);
    } catch {
      toast.error("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    const email = form.email.trim();
    if (!email) {
      toast.error("Enter the email you purchased with, then tap the link again.");
      return;
    }
    setResending(true);
    await supabase.functions.invoke("resend-purchase-links", { body: { email, productSlug } });
    setResending(false);
    toast.success("If a purchase exists for that email, fresh download links are on their way. 💛");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        <div className="bg-gradient-to-b from-secondary/10 to-card p-8 md:p-10">
          <DialogHeader className="text-center mb-5">
            <div className="w-14 h-14 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-7 w-7 text-secondary" />
            </div>
            <DialogTitle className="text-xl md:text-2xl font-heading font-bold text-foreground">
              {copy.heading}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto pt-2">
              {copy.description}
            </DialogDescription>
          </DialogHeader>

          {/* Price band */}
          <div className="flex items-center justify-center gap-3 mb-6">
            {hasDiscount && (
              <span className="text-muted-foreground line-through text-base">₹{price.mrpInr}</span>
            )}
            <span className="text-2xl font-heading font-bold text-foreground">₹{price.saleInr}</span>
            <span className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-wider">
              {price.offerLabel}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                maxLength={200}
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">Email Address</label>
              <input
                type="email"
                placeholder="your@email.com"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                required
              />
              <p className="text-[11px] text-muted-foreground mt-1">Your download links are sent here.</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">Phone Number</label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-24 px-2 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                >
                  {countryCodes.map((c) => (
                    <option key={`${c.code}-${c.country}`} value={c.code}>
                      {c.code} {c.country}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Phone number"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full py-6 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-2"
              disabled={submitting}
            >
              {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lock className="mr-2 h-4 w-4" />}
              {submitting ? copy.submitting : copy.cta}
            </Button>

            <p className="text-xs text-muted-foreground text-center pt-1 flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-3 w-3" /> {copy.reassurance}
            </p>
          </form>

          {!isCall && (
            <div className="text-center mt-4 pt-4 border-t border-border/50">
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="text-xs text-muted-foreground hover:text-secondary transition-colors"
              >
                {resending ? "Sending..." : "Already purchased? Get my links again"}
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
