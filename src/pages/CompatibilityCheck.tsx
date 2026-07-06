import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LotusWatermark from "@/components/LotusWatermark";

import { supabase } from "@/integrations/supabase/client";
import { countryCodes } from "@/lib/countryCodes";
import { toast } from "sonner";
import { fadeInUp, stagger } from "@/lib/animations";

const JOURNEY_OPTIONS = [
  "Trying naturally",
  "Undergoing IUI / IVF or other treatment",
  "Taking a break after one or more failed cycles",
  "Healing after a loss (miscarriage / failed transfer)",
  "Emotionally exhausted and not sure what's next",
];

const DURATION_OPTIONS = [
  "Less than 6 months",
  "6 months - 1 year",
  "1-2 years",
  "2-4 years",
  "More than 4 years",
  "I'm preparing before we begin",
];

const AGE_OPTIONS = [
  "Under 28",
  "28-32",
  "33-36",
  "37-40",
  "Above 40",
];

const MEDICAL_OPTIONS = [
  "We have a diagnosis (e.g. PCOS, endometriosis, low AMH, MFI, unexplained)",
  "We've had tests but no clear answers yet",
  "We haven't seen a specialist yet",
  "We've been through one or more failed cycles",
  "We've experienced a loss (miscarriage / failed transfer)",
  "I'd rather not share this right now",
];

const PAIN_OPTIONS = [
  "Constant anxiety and overthinking",
  "Self-blame (\"Is it my fault?\")",
  "Strain in the relationship with my partner",
  "Fear of hoping again after disappointment",
  "Feeling broken or unlike myself",
  "Pressure from family or society",
  "Other",
];

const SUPPORT_OPTIONS = [
  "Very supported. I have people who truly get it",
  "Somewhat supported. People try but don't fully understand",
  "Mostly alone. I don't share much",
  "Completely alone in this",
];

const COPING_OPTIONS = [
  "I try to stay strong but feel exhausted inside",
  "I cry often but keep it to myself",
  "I keep myself busy to avoid feeling",
  "I feel numb and disconnected lately",
  "Other",
];

const READINESS_OPTIONS = [
  "Yes, I'm open and curious",
  "Maybe. I want to know more first",
  "I'm not sure yet",
];

const OUTCOME_OPTIONS = [
  "Inner calm and less anxiety",
  "A stronger, more connected relationship with my partner",
  "To stop blaming myself",
  "Clarity on who I am beyond this journey",
  "The ability to hope again, without the fear of falling apart",
  "Other",
];

const REFERRAL_OPTIONS = [
  "Instagram",
  "YouTube",
  "Google / Search",
  "A friend or family member recommended me",
  "My doctor / clinic",
  "LinkedIn",
  "A webinar or online event",
  "Other",
];

// Steps: 0=contact, 1-13=Q1-Q13 => 14 total
const TOTAL_STEPS = 14;
const LAST_STEP = 13;

const CompatibilityCheck = () => {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Contact
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  // Q1-Q13
  const [journeyStage, setJourneyStage] = useState("");
  const [journeyDuration, setJourneyDuration] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [medicalContext, setMedicalContext] = useState<string[]>([]);
  const [emotionalLoad, setEmotionalLoad] = useState([5]);
  const [primaryPain, setPrimaryPain] = useState("");
  const [primaryPainOther, setPrimaryPainOther] = useState("");
  const [supportLevel, setSupportLevel] = useState("");
  const [copingStyle, setCopingStyle] = useState("");
  const [copingStyleOther, setCopingStyleOther] = useState("");
  const [healingReadiness, setHealingReadiness] = useState("");
  const [desiredOutcome, setDesiredOutcome] = useState("");
  const [desiredOutcomeOther, setDesiredOutcomeOther] = useState("");
  const [location, setLocation] = useState("");
  const [referralSource, setReferralSource] = useState("");
  const [openText, setOpenText] = useState("");

  const toggleMedical = (option: string) => {
    setMedicalContext((prev) => {
      if (prev.includes(option)) return prev.filter((o) => o !== option);
      if (prev.length >= 2) return prev;
      return [...prev, option];
    });
  };

  const canProceed = () => {
    switch (step) {
      case 0: return name.trim() && email.trim() && phone.trim();
      case 1: return !!journeyStage;
      case 2: return !!journeyDuration;
      case 3: return !!ageRange;
      case 4: return medicalContext.length >= 1;
      case 5: return true; // slider
      case 6: return !!primaryPain && (primaryPain !== "Other" || primaryPainOther.trim().length > 0);
      case 7: return !!supportLevel;
      case 8: return !!copingStyle && (copingStyle !== "Other" || copingStyleOther.trim().length > 0);
      case 9: return !!healingReadiness;
      case 10: return !!desiredOutcome && (desiredOutcome !== "Other" || desiredOutcomeOther.trim().length > 0);
      case 11: return true; // optional
      case 12: return !!referralSource;
      case 13: return true; // optional
      default: return false;
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const fullPhone = `${countryCode} ${phone.trim()}`;

    const payload = {
      full_name: name.trim(),
      email: email.trim(),
      phone: fullPhone,
      journey_stage: journeyStage,
      journey_duration: journeyDuration,
      age_range: ageRange,
      medical_context: medicalContext,
      emotional_load: emotionalLoad[0],
      primary_pain: primaryPain,
      primary_pain_other: primaryPainOther.trim() || null,
      support_level: supportLevel,
      coping_style: copingStyle,
      coping_style_other: copingStyleOther.trim() || null,
      healing_readiness: healingReadiness,
      desired_outcome: desiredOutcome,
      desired_outcome_other: desiredOutcomeOther.trim() || null,
      location: location.trim() || null,
      referral_source: referralSource,
      open_text: openText,
    };

    const { error } = await supabase
      .from("compatibility_check_submissions" as any)
      .insert(payload as any);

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
          journey_duration: journeyDuration,
          age_range: ageRange,
          medical_context: medicalContext,
          emotional_load: emotionalLoad[0],
          primary_pain: primaryPain,
          primary_pain_other: primaryPainOther.trim(),
          support_level: supportLevel,
          coping_style: copingStyle,
          coping_style_other: copingStyleOther.trim(),
          healing_readiness: healingReadiness,
          desired_outcome: desiredOutcome,
          desired_outcome_other: desiredOutcomeOther.trim(),
          location: location.trim(),
          referral_source: referralSource,
          open_text: openText,
        },
      },
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  const next = () => {
    if (step === LAST_STEP) handleSubmit();
    else setStep((s) => Math.min(s + 1, LAST_STEP));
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

  const OtherInput = ({
    show,
    value,
    onChange,
  }: {
    show: boolean;
    value: string;
    onChange: (v: string) => void;
  }) => {
    if (!show) return null;
    return (
      <input
        type="text"
        autoFocus
        placeholder="Please share, in your own words"
        maxLength={300}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    );
  };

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
              Thank you for trusting this space. ♡
            </h2>
            <p className="text-muted-foreground text-base mb-4">
              Your answers have come directly to Archana. No one else will read them.
            </p>
            <p className="text-muted-foreground text-base mb-8">
              She will take a few moments to go through what you've shared before your call, so you never have to repeat yourself from the beginning.
            </p>
            <p className="text-foreground/80 italic mb-6">
              If this feels like the right next step, reserve your gentle Emotional Mapping Call. Pay ₹999 to hold your slot. It's fully refundable, and counts towards any program you buy.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
              <Link to="/emotional-mapping-call">
                Reserve My Emotional Mapping Call <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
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
          <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center mb-8">
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
              SaShaktii Inner Bloom
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground leading-tight mb-3">
              Compatibility Check
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-xl mx-auto text-sm italic">
              This isn't a test. There are no right answers. Just you, being honest with yourself.
            </motion.p>
          </motion.div>

          {/* Confidentiality notice */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-2xl border-2 border-secondary/40 bg-secondary/5 p-5"
          >
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/85 leading-relaxed">
                Everything you share here goes directly and only to Archana. No team member, no assistant, no third party will ever see your responses. This is a completely private, safe space, share as honestly as you feel comfortable.
              </p>
            </div>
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
                          {countryCodes.map((c) => (
                            <option key={`${c.code}-${c.country}`} value={c.code}>{c.code} {c.country}</option>
                          ))}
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
                      How long have you been on this journey?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={DURATION_OPTIONS} value={journeyDuration} onChange={setJourneyDuration} />
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      How old are you?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={AGE_OPTIONS} value={ageRange} onChange={setAgeRange} />
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      What has your medical journey looked like so far?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">
                      Choose up to 2. You don't have to name a diagnosis. Archana can explore this gently on the call.
                    </p>
                    <div className="space-y-3">
                      {MEDICAL_OPTIONS.map((option) => {
                        const selected = medicalContext.includes(option);
                        const disabled = !selected && medicalContext.length >= 2;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleMedical(option)}
                            disabled={disabled}
                            className={`w-full text-left px-5 py-4 rounded-xl border transition-all text-sm ${
                              selected
                                ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/20"
                                : disabled
                                ? "border-border bg-muted/30 text-muted-foreground/60 cursor-not-allowed"
                                : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:bg-primary/5"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`w-4 h-4 rounded-md border-2 flex-shrink-0 flex items-center justify-center ${
                                  selected ? "border-primary bg-primary" : "border-muted-foreground/40"
                                }`}
                              >
                                {selected && <Check className="w-3 h-3 text-primary-foreground" />}
                              </span>
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      {medicalContext.length}/2 selected
                    </p>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      On a scale of 1-10, how emotionally heavy does life feel right now?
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
                        <span>1. Manageable</span>
                        <span className="text-2xl font-heading font-bold text-primary">{emotionalLoad[0]}</span>
                        <span>10. Completely overwhelmed</span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      What feels hardest at this moment?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={PAIN_OPTIONS} value={primaryPain} onChange={setPrimaryPain} />
                    <OtherInput show={primaryPain === "Other"} value={primaryPainOther} onChange={setPrimaryPainOther} />
                  </div>
                )}

                {step === 7 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      How emotionally supported do you feel right now?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={SUPPORT_OPTIONS} value={supportLevel} onChange={setSupportLevel} />
                  </div>
                )}

                {step === 8 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Which statement feels closest to how you're coping?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={COPING_OPTIONS} value={copingStyle} onChange={setCopingStyle} />
                    <OtherInput show={copingStyle === "Other"} value={copingStyleOther} onChange={setCopingStyleOther} />
                  </div>
                )}

                {step === 9 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Are you open to emotional healing tools, like breathing, EFT, or gentle reflection practices?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={READINESS_OPTIONS} value={healingReadiness} onChange={setHealingReadiness} />
                  </div>
                )}

                {step === 10 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      If this journey felt emotionally lighter, what would you want most?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={OUTCOME_OPTIONS} value={desiredOutcome} onChange={setDesiredOutcome} />
                    <OtherInput show={desiredOutcome === "Other"} value={desiredOutcomeOther} onChange={setDesiredOutcomeOther} />
                  </div>
                )}

                {step === 11 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      Where are you based?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Optional. Helps Archana know if in-person sessions are possible.</p>
                    <input
                      type="text"
                      placeholder="City, Country"
                      maxLength={120}
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                )}

                {step === 12 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      How did you find SaShaktii?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Choose one</p>
                    <RadioGroup options={REFERRAL_OPTIONS} value={referralSource} onChange={setReferralSource} />
                  </div>
                )}

                {step === 13 && (
                  <div>
                    <h2 className="text-lg font-heading font-semibold text-foreground mb-1">
                      In your own words, what would you love to feel different about, starting now?
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">Optional</p>
                    <textarea
                      rows={6}
                      maxLength={2000}
                      placeholder="There are no right words. Whatever comes to mind, write it."
                      value={openText}
                      onChange={(e) => setOpenText(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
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
                {step === LAST_STEP
                  ? submitting
                    ? "Sending..."
                    : "Send My Answers to Archana →"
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
