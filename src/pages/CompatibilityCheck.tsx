import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LotusWatermark from "@/components/LotusWatermark";
import CompatibilityForm from "@/components/CompatibilityForm";

const CompatibilityCheck = () => {
  const [done, setDone] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {done ? (
        <section className="pt-28 pb-16 px-4 min-h-[80vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg w-full text-center"
          >
            <Heart className="w-12 h-12 text-secondary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Thank you for trusting this space. ♡
            </h2>
            <p className="text-muted-foreground text-base mb-4">
              Your answers have come directly to Archana. No one else will read them.
            </p>
            <p className="text-muted-foreground text-base mb-8">
              She will take a few moments to go through what you've shared before your call, so you never have to repeat yourself from the beginning.
            </p>
            <p className="text-foreground/80 italic mb-6">
              Already booked? You're all set. If not, your next step is The Positive Cycle Plan, a private 45-minute online session with Archana.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
              <Link to="/positive-cycle-plan">
                Book My Session · ₹2,499 <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </section>
      ) : (
        <section className="pt-28 pb-16 md:pb-24 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <LotusWatermark className="w-[400px] h-[400px]" />
          </div>
          <CompatibilityForm onComplete={() => setDone(true)} />
        </section>
      )}

      <Footer />
    </div>
  );
};

export default CompatibilityCheck;
