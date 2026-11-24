import { useState } from "react";
import { Send, Heart, Lock } from "lucide-react";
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

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productSlug: string;
  productTitle: string;
  onUnlock: () => void;
};

export default function DownloadGateDialog({
  open,
  onOpenChange,
  productSlug,
  productTitle,
  onUnlock,
}: Props) {
  const [form, setForm] = useState({ full_name: "", email: "" });
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || !phone.trim()) return;
    setSubmitting(true);

    const fullPhone = `${countryCode} ${phone.trim()}`;
    const source = `${productSlug}_download`;
    const email = form.email.trim();
    const fullName = form.full_name.trim();

    const { error } = await supabase
      .from("toolkit_interests")
      .insert({ email, full_name: fullName, phone: fullPhone, source });

    // For downloads, duplicate email is fine, they've downloaded before, let them through
    if (error && error.code !== "23505") {
      setSubmitting(false);
      toast.error("Something went wrong. Please try again.");
      return;
    }

    // Remember who this is, so every subsequent download is attributed to them (by email)
    saveLead({ email, name: fullName });

    // Best-effort confirmation email, don't block download if it fails
    supabase.functions
      .invoke("send-email", {
        body: {
          type: "product_download",
          data: {
            first_name: form.full_name.trim(),
            email: form.email.trim(),
            phone: fullPhone,
            product: productTitle,
          },
        },
      })
      .catch(() => {
        /* fire-and-forget */
      });

    sessionStorage.setItem(`unlocked_${productSlug}`, "true");
    setSubmitting(false);
    toast.success("Your downloads are ready below. 💛");
    onUnlock();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        <div className="bg-gradient-to-b from-secondary/10 to-card p-8 md:p-10">
          <DialogHeader className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-7 w-7 text-secondary" fill="currentColor" />
            </div>
            <DialogTitle className="text-xl md:text-2xl font-heading font-bold text-foreground">
              A few details, then your guide is yours.
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto pt-2">
              We use this to send your workbook and the occasional gentle note, never spam.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                Full Name
              </label>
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
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                Phone Number
              </label>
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
              <Send className="mr-2 h-4 w-4" />
              {submitting ? "Unlocking..." : "Unlock My Free Guide"}
            </Button>

            <p className="text-xs text-muted-foreground text-center pt-1 flex items-center justify-center gap-1.5">
              <Lock className="h-3 w-3" /> No spam, ever. 100% confidential.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
