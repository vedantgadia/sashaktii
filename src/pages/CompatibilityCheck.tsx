import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import LotusWatermark from "@/components/LotusWatermark";
import TurnstileWidget, { resetTurnstile } from "@/components/TurnstileWidget";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { fadeInUp, stagger } from "@/lib/animations";

const JOURNEY_OPTIONS = [
  "Trying naturally",
  "Undergoing fertility treatment",
  "Taking a break after failed cycles",
  "Healing after loss",
  "Emotionally exhausted and confused",
];

const PAIN_OPTIONS = [
  "Constant anxiety",
  "Self-blame",
  "Relationship strain",
  "Fear of hoping",
  "Feeling broken",
  "Society pressure",
];

const SUPPORT_OPTIONS = [
  "Very supported",
  "Somewhat supported",
  "Not supported",
  "I feel alone",
];

const COPING_OPTIONS = [
  "I try to stay strong but feel tired inside",
  "I cry often but don't share much",
  "I distract myself to avoid feeling",
  "I feel numb lately",
];

const READINESS_OPTIONS = ["Yes", "Maybe", "Not sure"];

const OUTCOME_OPTIONS = [
  "Inner calm",
  "Better relationship",
  "Self-love",
  "Clarity",
  "Hope without pressure",
];

const TOTAL_STEPS = 11; // 0=contact, 1-9=questions, 10=submit

const CompatibilityCheck = () => {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  // Contact info
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  // Form data
  const [journeyStage, setJourneyStage] = useState("");
  const [emotionalLoad, setEmotionalLoad] = useState([5]);
  const [primaryPain, setPrimaryPain] = useState("");
  const [supportLevel, setSupportLevel] = useState("");
  const [copingStyle, setCopingStyle] = useState("");
  const [healingReadiness, setHealingReadiness] = useState("");
  const [desiredOutcome, setDesiredOutcome] = useState("");
  const [buyingReadiness, setBuyingReadiness] = useState([5]);
  const [openText, setOpenText] = useState("");

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const canProceed = () => {
    switch (step) {
      case 0: return name.trim() && email.trim() && phone.trim();
      case 1: return !!journeyStage;
      case 2: return true; // slider always has value
      case 3: return !!primaryPain;
      case 4: return !!supportLevel;
      case 5: return !!copingStyle;
      case 6: return !!healingReadiness;
      case 7: return !!desiredOutcome;
      case 8: return true; // slider always has value
      case 9: return true; // optional
      case 10: return !!turnstileToken;
      default: return false;
    }
  };

  const handleSubmit = async () => {
    if (!turnstileToken) {
      toast.error("Please complete the verification check.");
      return;
    }
    setSubmitting(true);

    const { data: verifyData, error: verifyError } = await supabase.functions.invoke("verify-turnstile", {
      body: { token: turnstileToken },
    });
    if (verifyError || !verifyData?.success) {
      setSubmitting(false);
      toast.error("Verification failed. Please try again.");
      resetTurnstile();
      setTurnstileToken(null);
      return;
    }

    const fullPhone = `${countryCode} ${phone.trim()}`;
    const formData = {
      journey_stage: journeyStage,
      emotional_load: emotionalLoad[0],
      primary_pain: primaryPain,
      support_level: supportLevel,
      coping_style: copingStyle,
      healing_readiness: healingReadiness,
      desired_outcome: desiredOutcome,
      buying_readiness: buyingReadiness[0],
      open_text: openText,
    };

    const messageText = Object.entries(formData)
      .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
      .join("\n");

    const { error } = await supabase.from("contact_submissions").insert({
      name: name.trim(),
      email: email.trim(),
      phone: fullPhone,
      inquiry_type: "Compatibility Check",
      message: messageText,
    });

    if (error) {
      setSubmitting(false);
      toast.error("Something went wrong. Please try again.");
      return;
    }

    await supabase.functions.invoke("send-email", {
      body: {
        type: "compatibility",
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: fullPhone,
          journey_stage: journeyStage,
          emotional_load: emotionalLoad[0],
          primary_pain: primaryPain,
          support_level: supportLevel,
          coping_style: copingStyle,
          healing_readiness: healingReadiness,
          desired_outcome: desiredOutcome,
          buying_readiness: buyingReadiness[0],
          open_text: openText,
        },
      },
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  const next = () => {
    if (step === 10) {
      handleSubmit();
    } else {
      setStep((s) => Math.min(s + 1, 10));
    }
  };

  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  const RadioGroup = ({
    options,
    value,
    onChange,
  }: {
    options: string[];
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div className="space-y-3">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`w-full text-left px-5 py-4 rounded-xl border transition-all text-sm ${
            value === option
              ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/20"
              : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:bg-primary/5"
          }`}
        >
          <span className="flex items-center gap-3">
            <span
              className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                value === option ? "border-primary" : "border-muted-foreground/40"
              }`}
            >
              {value === option && <span className="w-2 h-2 rounded-full bg-primary" />}
            </span>
            {option}
          </span>
        </button>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-28 pb-16 px-4 min-h-[80vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg w-full text-center"
          >
            <Heart className="w-12 h-12 text-secondary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Thank you 🤍
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Your answers help me understand how to support you better.
            </p>
            <p className="text-muted-foreground mb-8">
              If this feels aligned, you can book a gentle clarity call below.
            </p>
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <CalendlyEmbed
                title="Book Your Clarity Call"
                subtitle="Pick a time that works best for you."
              />
            </div>
          </motion.div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
          <LotusWatermark className="w-[400px] h-[400px]" />
        </div>

        <div className="container mx-auto max-w-2xl">
          {/* Header */}
          <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              SaShaktii Inner Bloom™
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground leading-tight mb-4">
              Compatibility Check
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-xl mx-auto text-sm">
              This gentle check helps me understand where you are emotionally and whether my approach is right for you. Please answer honestly. Everything is confidential.
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Step {step + 1} of {TOTAL_STEPS}
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-10 min-h-[360px] flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="flex-1"
              >
                {step === 0 && (
                  <div className="space-y-5">
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">Let's start with your details</h2>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        maxLength={200}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        maxLength={255}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Phone *</label>
                      <div className="flex gap-2">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="w-24 px-2 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        >
                          <option value="+91">+91</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+61">+61</option>
                          <option value="+971">+971</option>
                          <option value="+65">+65</option>
                          <option value="+49">+49</option>
                          <option value="+33">+33</option>
                          <option value="+81">+81</option>
                          <option value="+86">+86</option>
                        </select>
                        <input
                          type="tel"
                          placeholder="Phone number"
                          maxLength={20}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Which best describes where you are right now?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={JOURNEY_OPTIONS} value={journeyStage} onChange={setJourneyStage} />
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      On a scale of 1–10, how emotionally heavy does life feel right now?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-8">Slide to select</p>
                    <div className="px-2">
                      <Slider
                        value={emotionalLoad}
                        onValueChange={setEmotionalLoad}
                        min={1}
                        max={10}
                        step={1}
                        className="mb-4"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>1 — Light</span>
                        <span className="text-2xl font-heading font-bold text-primary">{emotionalLoad[0]}</span>
                        <span>10 — Very heavy</span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      What feels hardest at this moment?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={PAIN_OPTIONS} value={primaryPain} onChange={setPrimaryPain} />
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      How supported do you feel emotionally?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={SUPPORT_OPTIONS} value={supportLevel} onChange={setSupportLevel} />
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Which statement feels closest to you?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={COPING_OPTIONS} value={copingStyle} onChange={setCopingStyle} />
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Are you open to emotional healing tools (breathing, EFT, reflection)?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={READINESS_OPTIONS} value={healingReadiness} onChange={setHealingReadiness} />
                  </div>
                )}

                {step === 7 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      If this journey felt emotionally lighter, what would you want most?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={OUTCOME_OPTIONS} value={desiredOutcome} onChange={setDesiredOutcome} />
                  </div>
                )}

                {step === 8 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      On a scale of 1–10, how ready are you to stop doing this alone?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-8">Slide to select</p>
                    <div className="px-2">
                      <Slider
                        value={buyingReadiness}
                        onValueChange={setBuyingReadiness}
                        min={1}
                        max={10}
                        step={1}
                        className="mb-4"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>1 — Not ready</span>
                        <span className="text-2xl font-heading font-bold text-primary">{buyingReadiness[0]}</span>
                        <span>10 — Very ready</span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 9 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      What would you love support with right now?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Optional — share anything on your heart</p>
                    <textarea
                      rows={5}
                      maxLength={2000}
                      placeholder="Take your time… there's no wrong answer."
                      value={openText}
                      onChange={(e) => setOpenText(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    />
                  </div>
                )}

                {step === 10 && (
                  <div className="text-center space-y-6">
                    <h2 className="text-xl font-heading font-semibold text-foreground">
                      Almost there 🤍
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      Please complete the verification below and submit your responses.
                    </p>
                    <TurnstileWidget
                      onVerify={handleTurnstileVerify}
                      onExpire={() => setTurnstileToken(null)}
                      className="flex justify-center"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/50">
              <Button
                type="button"
                variant="ghost"
                onClick={prev}
                disabled={step === 0}
                className="gap-2 text-muted-foreground"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>

              <Button
                type="button"
                onClick={next}
                disabled={!canProceed() || submitting}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                {step === 10
                  ? submitting
                    ? "Submitting..."
                    : "Submit"
                  : (
                    <>
                      Next <ArrowRight className="w-4 h-4" />
                    </>
                  )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CompatibilityCheck;
