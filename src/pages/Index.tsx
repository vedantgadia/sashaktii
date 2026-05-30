import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Shield,
  Flower2,
  Users,
  ArrowRight,
  Sparkles,
  HandHeart,
  Brain,
  Quote,
  BriefcaseMedical,
  Cloud,
  X } from
"lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


import lotusIconCircle from "@/assets/lotus-icon-circle.png";
import archanaHero from "@/assets/archana-hero.jpg";
import archanaCasual from "@/assets/archana-casual.jpg";
import frameworkStabilize from "@/assets/framework-stabilize.jpg";
import frameworkStrengthen from "@/assets/framework-strengthen.jpg";
import frameworkAlign from "@/assets/framework-align.jpg";
import frameworkBloom from "@/assets/framework-bloom.jpg";
import LotusWatermark from "@/components/LotusWatermark";

import { fadeInUp, stagger } from "@/lib/animations";

const Index = () => {
  const { data: faqs } = useQuery({
    queryKey: ["faqs-home"],
    queryFn: async () => {
      const { data } = await supabase.
      from("faqs").
      select("*").
      eq("is_published", true).
      order("sort_order").
      limit(5);
      return data ?? [];
    }
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials-home"],
    queryFn: async () => {
      const { data } = await supabase.
      from("testimonials").
      select("*").
      eq("is_published", true).
      order("sort_order");
      return data ?? [];
    }
  });

  const frameworkSteps = [
  {
    title: "Stabilize",
    desc: "Restore calm, process grief, and find your footing.",
    image: frameworkStabilize,
    color: "from-primary/90"
  },
  {
    title: "Strengthen",
    desc: "Rebuild resilience, boundaries, and self-trust.",
    image: frameworkStrengthen,
    color: "from-accent/90"
  },
  {
    title: "Align",
    desc: "Connect with your intuition and authentic desires.",
    image: frameworkAlign,
    color: "from-foreground/90"
  },
  {
    title: "Bloom",
    desc: "Embrace your journey with renewed purpose and joy.",
    image: frameworkBloom,
    color: "from-primary/90"
  }];


  const whoCards = [
  {
    icon: <Heart className="w-7 h-7 text-secondary" fill="currentColor" />,
    title: "TTC Journey",
    desc: "For those on the natural path, carrying the monthly weight of hope and disappointment.",
    bg: "bg-gradient-to-br from-secondary/5 to-card",
    iconBg: "bg-secondary/10"
  },
  {
    icon: <BriefcaseMedical className="w-7 h-7 text-primary" fill="currentColor" />,
    title: "IUI/IVF Cycles",
    desc: "Supporting you through the emotional toll of clinical treatment. Finding calm between injections, appointments, and waiting.",
    bg: "bg-gradient-to-br from-primary/5 to-card",
    iconBg: "bg-primary/10"
  },
  {
    icon: <Cloud className="w-7 h-7 text-secondary" fill="currentColor" />,
    title: "Healing from Loss",
    desc: "A gentle space for the bereaved. Honoring your loss and healing the heart with absolute compassion.",
    bg: "bg-gradient-to-br from-secondary/5 to-card",
    iconBg: "bg-secondary/10"
  },
  {
    icon: <Brain className="w-7 h-7 text-primary" fill="currentColor" />,
    title: "Emotionally Exhausted & Confused",
    desc: "When the overwhelm takes over and you don't know what to feel anymore. A space to find clarity and calm.",
    bg: "bg-gradient-to-br from-primary/5 to-card",
    iconBg: "bg-primary/10"
  }];


  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ===== HERO — Split Layout ===== */}
      <section className="relative pt-20 overflow-hidden bg-muted">
        {/* Background lotus */}
        <div className="absolute top-0 right-0 opacity-[0.06] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
          <LotusWatermark className="w-[500px] h-[500px]" />
        </div>

        {/* Green accent block */}
        <div className="absolute top-0 left-0 hidden md:block md:w-[35%] h-full bg-primary">
          <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none transform -translate-x-1/4 translate-y-1/4">
            <LotusWatermark className="w-[400px] h-[400px] text-primary-foreground [&_*]:!text-primary-foreground" />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center min-h-[600px] py-16 md:py-24">
            {/* Left — Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-1/2 relative flex justify-center md:justify-start md:pl-8 lg:pl-16 mb-12 md:mb-0">
              
              <div className="relative w-4/5 max-w-md rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={archanaHero}
                  alt="Archana Khemka — Emotional Creation Mentor"
                  className="w-full h-auto object-cover aspect-[4/5]" />
                
              </div>
              {/* Floating icon */}
              

              
            </motion.div>

            {/* Right — Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="w-full md:w-1/2 md:pl-8 lg:pl-12">
              
              <div className="max-w-xl">
                <motion.h1
                  variants={fadeInUp}
                  className="text-4xl lg:text-5xl font-heading text-foreground leading-[1.15] mb-6">
                  
                  You've been trying so hard
                  <br />
                  to get pregnant.
                  <br />
                  Has anyone asked you how
                  <br />
                  you're actually <span className="text-secondary italic">living</span>?
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-md">
                  You are not broken. You are exhausted. And you deserve more than just another protocol, another app, another "just relax" from someone who has never walked this road.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 rounded-full shadow-lg">
                    
                    <Link to="/emotional-mapping-call">Book a Discovery Call</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== THE QUESTION NOBODY IS ASKING YOU ===== */}
      <section className="relative py-20 md:py-28 bg-muted overflow-hidden px-4">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
          <LotusWatermark className="w-[700px] h-[700px]" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-6">
              The Real Question
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading text-foreground leading-[1.15] mb-10">
              Everyone is asking <span className="italic text-primary">when</span>.
              <br />
              Nobody is asking <span className="italic text-secondary">how</span>.
            </motion.h2>
            <motion.div variants={fadeInUp} className="space-y-5 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              <p>
                The day you get a positive test does not erase the trauma of every negative one. Women who conceive in chronic stress carry that nervous-system dysregulation into pregnancy. Into labour. Into how they hold their baby.
              </p>
              <p>
                The healing is not something you do after. It is something you do <span className="italic text-foreground font-medium">now</span>.
              </p>
              <p className="text-foreground font-medium">
                Time is the only thing you cannot get back. You will spend the next 6 months waiting. What you <span className="italic text-secondary">can</span> choose is who you become while you wait.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== EITHER WAY YOU WIN ===== */}
      <section className="py-16 md:py-20 bg-background px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
            <motion.p variants={fadeInUp} className="text-xs font-semibold text-primary tracking-[0.3em] uppercase text-center mb-4">
              The Promise
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading text-foreground text-center mb-12">
              Either Way, <span className="italic text-secondary">You Win Today.</span>
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <motion.div variants={fadeInUp} className="rounded-[2rem] p-8 md:p-10 bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 shadow-sm">
                <p className="text-xs font-semibold text-secondary tracking-[0.25em] uppercase mb-5">
                  If You Conceive Today
                </p>
                <p className="text-xl md:text-2xl font-heading text-foreground leading-snug mb-4">
                  You enter pregnancy <span className="italic">healed, regulated, ready.</span> Not traumatised.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Your relationship stays intact. You stay intact. You meet your child as the woman you fought to become, not the woman the waiting made you.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="rounded-[2rem] p-8 md:p-10 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 shadow-sm">
                <p className="text-xs font-semibold text-primary tracking-[0.25em] uppercase mb-5">
                  If It Takes More Time
                </p>
                <p className="text-xl md:text-2xl font-heading text-foreground leading-snug mb-4">
                  You live those months <span className="italic">fully</span>. Not in survival mode. Not in a waiting room.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Alive. Connected to your partner. Connected to yourself. With tools you will carry for the rest of your life, no matter what comes next.
                </p>
              </motion.div>
            </div>
            <motion.p variants={fadeInUp} className="text-center mt-10 text-lg md:text-xl font-heading italic text-foreground tracking-wide">
              Either way, you win today.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ===== QUOTES — Floating Bubbles ===== */}
      <section className="py-12 bg-card relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-foreground mb-10">
            
            You Are Not Alone
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
            
            {[
            { text: "My body feels betrayed.", featured: true },
            { text: "I keep blaming myself.", featured: false },
            { text: "I'm scared to hope again.", featured: true },
            { text: "This journey is hurting my relationship.", featured: false },
            { text: "I don't recognize myself.", featured: true },
            { text: "I'm tired of being strong.", featured: false },
            { text: "This is overwhelming.", featured: false },
            { text: "Everyone around me is pregnant.", featured: true },
            { text: "I feel like I'm failing.", featured: true },
            { text: "No one truly understands.", featured: false },
            { text: "I've lost who I was before this.", featured: false },
            { text: "I can't enjoy anything anymore.", featured: true }].
            map((item, idx) =>
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className={`px-5 py-2.5 rounded-full shadow-sm border border-card ${
              item.featured ?
              "bg-gradient-to-r from-secondary/10 to-secondary/15 scale-105" :
              "bg-gradient-to-r from-primary/5 to-primary/10"}`
              }>
              
                <p className={`font-medium text-sm ${item.featured ? "text-foreground" : "text-muted-foreground"}`}>
                  "{item.text}"
                </p>
              </motion.div>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-medium mt-8">
            
            If any of this resonates, you've found a safe place.
          </motion.p>
        </div>
      </section>

      {/* ===== WHO THIS IS FOR — Staggered Cards ===== */}
      <section className="py-16 lg:py-20 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl" />
          <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left — Sticky header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="w-full lg:w-1/3 lg:sticky lg:top-32">
              
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 shadow-sm mb-6">
                
                <Flower2 className="w-4 h-4 text-secondary" />
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Your Journey
                </span>
              </motion.div>
              <motion.h2
                variants={fadeInUp}
                className="text-4xl md:text-5xl font-heading text-foreground mb-6 leading-[1.15]">
                
                Who This Is For
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground text-lg leading-relaxed mb-8">
                Honoring every path to motherhood. We provide a safe, nurturing space tailored to the specific emotional
                challenges of your unique experience.
              </motion.p>
              <motion.div
                variants={fadeInUp}
                className="hidden lg:flex items-center gap-4 text-sm font-medium text-foreground">
                
                <div className="w-12 h-[1px] bg-border"></div>
                Explore our specialized support
              </motion.div>
            </motion.div>

            {/* Right — Staggered cards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="w-full lg:w-2/3">
              
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                {/* Column 1 */}
                <div className="flex flex-col gap-6 lg:gap-8">
                  {[whoCards[0], whoCards[2]].map((card, idx) =>
                  <Link to="/contact" key={idx}>
                      <motion.div
                      variants={fadeInUp}
                      className={`group relative ${card.bg} rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-card hover:shadow-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer`}>
                      
                        <div className="absolute top-0 right-0 w-32 h-32 bg-card/40 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                        <div
                        className={`w-16 h-16 ${card.iconBg} rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                        
                          {card.icon}
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-foreground mb-4 relative z-10">{card.title}</h3>
                        <p className="text-muted-foreground leading-relaxed relative z-10">{card.desc}</p>
                        <div className="mt-8 flex items-center text-sm font-medium text-secondary opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 relative z-10">
                          Learn more <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                      </motion.div>
                    </Link>
                  )}
                </div>
                {/* Column 2 — Staggered */}
                <div className="flex flex-col gap-6 lg:gap-8 sm:pt-16">
                  {[whoCards[1], whoCards[3]].map((card, idx) =>
                  <Link to="/contact" key={idx}>
                      <motion.div
                      variants={fadeInUp}
                      className={`group relative ${card.bg} rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-card hover:shadow-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer`}>
                      
                        <div className="absolute top-0 right-0 w-32 h-32 bg-card/40 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                        <div
                        className={`w-16 h-16 ${card.iconBg} rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                        
                          {card.icon}
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-foreground mb-4 relative z-10">{card.title}</h3>
                        <p className="text-muted-foreground leading-relaxed relative z-10">{card.desc}</p>
                        <div className="mt-8 flex items-center text-sm font-medium text-secondary opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 relative z-10">
                          Learn more <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                      </motion.div>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== WHAT THIS IS NOT ===== */}
      <section className="py-16 md:py-20 bg-card px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="rounded-[2rem] bg-background border-2 border-border/60 shadow-lg p-8 md:p-12">
            <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4 text-center">
              Before You Read Further
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading text-foreground text-center mb-10">
              Let me be clear about what this is <span className="italic text-secondary">not</span>.
            </motion.h2>
            <motion.ul variants={fadeInUp} className="space-y-4 mb-10 max-w-2xl mx-auto">
              {[
                "This is NOT medical advice.",
                "This is NOT a fertility treatment.",
                "This is NOT a list of foods, yoga poses, or supplements.",
                "This is NOT another person telling you to \"just relax.\"",
                "This is NOT a promise that you will get pregnant."
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-3 text-base md:text-lg text-foreground/85 leading-relaxed">
                  <X className="w-5 h-5 text-secondary shrink-0 mt-1" />
                  <span>{line}</span>
                </li>
              ))}
            </motion.ul>
            <motion.div variants={fadeInUp} className="pt-8 border-t border-border/60 space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p>
                <span className="font-heading text-xl text-foreground">What this <span className="italic text-primary">is</span>:</span> A structured, evidence-based emotional transformation journey for women and couples navigating fertility. Using nervous-system regulation, EFT, Ho'oponopono, and relationship healing.
              </p>
              <p>
                Stay with your doctor. What I offer works <span className="text-foreground font-medium">alongside</span> your medical treatment. Because no doctor can heal what the waiting has done to your nervous system, your sense of self, or your relationship.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOUNDER ===== */}
      <section className="py-16 bg-gradient-to-b from-background to-muted relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
          <LotusWatermark className="w-[800px] h-[800px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            
            <motion.div variants={fadeInUp} className="w-full md:w-1/2">
              <div className="relative rounded-t-full rounded-b-[3rem] overflow-hidden aspect-[4/5] shadow-2xl border-8 border-card">
                <img
                  src={archanaCasual}
                  alt="Archana Khemka"
                  className="w-full h-full move-down object-cover object-[center_15%]" />
                
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="w-full md:w-1/2 bg-card/60 backdrop-blur-md p-10 lg:p-12 rounded-[2.5rem] shadow-xl border border-card">
              
              <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Why Archana</span>
              <h2 className="text-4xl lg:text-5xl font-heading text-foreground mt-2 mb-6">Archana Khemka</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
                <p>
                  I spent 4 years trying to become a mother. One failed cycle. Another. Then another. I know the silence of the bathroom after a negative test. I know what it costs a marriage. I know what a Marwari woman hears at every family gathering.
                </p>
                <p>
                  I am also a mother of twins. A former finance professor. An ICF MCC certified mentor, the highest credential in the coaching profession. I did not build SaShaktii from a textbook. I built it from the floor I once sat on, wondering if I would ever feel like myself again.
                </p>
                <p>
                  What I learned: the day you conceive does not heal the trauma of every cycle that failed. And the way you conceive, in stress, in fear, in survival mode, follows you into pregnancy and into how you mother your child. So we heal <span className="italic text-foreground font-medium">now</span>. Not after.
                </p>
              </div>
              <Button asChild className="bg-foreground hover:bg-foreground/90 text-background px-8 py-3.5 rounded-full">
                <Link to="/about">Read My Full Story</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== The Real Problem ===== */}
      <section className="py-12 md:py-16 bg-card px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Fertility Is Not Just Medical. <span className="text-secondary italic">It Is Emotional.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Women receive medical protocols, medications, and procedures, but almost no one addresses the emotional
              weight of it all.
            </p>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {[
            {
              icon: Brain,
              title: "Nervous System Dysregulation",
              desc: "Constant anxiety, hypervigilance, and emotional overwhelm keep your body in survival mode."
            },
            {
              icon: Heart,
              title: "Emotional Isolation",
              desc: "Shame, silence, and social pressure create deep loneliness, even when surrounded by people."
            },
            {
              icon: Users,
              title: "Relationship Strain",
              desc: "Grief, timing pressure, and unspoken pain can quietly damage the relationship you need most."
            }].
            map((item, i) =>
            <motion.div
              key={i}
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-background border border-border/50 text-center">
              
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-5">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== FRAMEWORK — Full-bleed Panels ===== */}
      <section className="py-14 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.span variants={fadeInUp} className="text-secondary font-semibold tracking-wider uppercase text-sm">
              Discovering Pathways
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl font-heading text-foreground mt-2 mb-4">
              Inner Bloom Framework
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-2xl mx-auto">
              A structured yet flexible approach to finding your center during the fertility journey.
            </motion.p>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row h-auto md:h-[600px] w-full">
          {frameworkSteps.map((step, idx) =>
          <div
            key={idx}
            className="relative flex-1 group overflow-hidden border-b md:border-b-0 md:border-r border-card/20 last:border-r-0 h-[300px] md:h-auto">
            
              <img
              src={step.image}
              alt={step.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            
              <div
              className={`absolute inset-0 bg-gradient-to-t ${step.color} via-foreground/20 to-transparent opacity-80`}>
            </div>
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-center">
                <h3 className="text-3xl font-heading text-primary-foreground mb-3">{step.title}</h3>
                <p className="text-primary-foreground/90 mb-6 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
                <Link
                to="/contact"
                className="bg-card/20 hover:bg-card/30 backdrop-blur-sm text-primary-foreground border border-primary-foreground/50 px-6 py-2 rounded-full text-sm font-medium transition-colors">
                
                  Find Out More →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== What SaShaktii Helps With ===== */}
      <section className="py-12 md:py-16 bg-background px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14">
            
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
              How We Support You
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              What SaShaktii Helps You With
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Because healing the heart creates space for new life to begin.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {[
            {
              icon: Flower2,
              title: "Free Toolkit",
              desc: "Download our comprehensive guide to navigating the emotional complexities of fertility treatments.",
              path: "/free-resources"
            },
            {
              icon: Shield,
              title: "1-on-1 Coaching",
              desc: "Personalized coaching sessions tailored to your unique journey and emotional needs.",
              path: "/contact"
            },
            {
              icon: Users,
              title: "Community Support",
              desc: "Join our supportive community of women who truly understand what you're going through.",
              path: "/community"
            }].
            map((service, idx) =>
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-card rounded-3xl p-8 shadow-lg border border-border/30 hover:-translate-y-1 transition-transform duration-300">
              
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-heading text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">{service.desc}</p>
                <Link
                to={service.path}
                className="inline-flex items-center text-foreground font-medium hover:text-secondary transition-colors">
                
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-14 md:py-20 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}>
            
            <motion.p variants={fadeInUp} className="text-lg italic text-primary mb-4">
              You don't have to be strong here.
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Heal the Woman First. <span className="text-primary italic">The Womb Follows.</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              
              Take the first step toward emotional safety. Whether it's a free resource, a conversation, or a deeper
              program, we're here when you're ready.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-base px-8 py-6 rounded-xl">
                <Link to="/emotional-mapping-call">
                  Book a Free Call
                  <Heart className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/5 text-base px-8 py-6 rounded-xl">
                
                <Link to="/free-resources">Get the Free Toolkit</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIALS — Moving Carousel ===== */}
      <section className="py-14 bg-card overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14">
            
            <motion.h2 variants={fadeInUp} className="text-4xl font-heading text-foreground mb-4">
              Our Testimonials
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground">
              What our community is saying about us.
            </motion.p>
          </motion.div>
        </div>

        {/* Infinite scrolling marquee */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

          <div className="flex animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] w-max gap-6 px-6">
            {[...testimonials, ...testimonials].map((t, i) =>
            <div
              key={i}
              className="w-[340px] md:w-[400px] flex-shrink-0 bg-secondary/5 rounded-3xl p-8 border border-secondary/15 hover:border-secondary/30 transition-colors">
              
                <Quote className="text-secondary/30 w-8 h-8 mb-4" />
                <p className="text-foreground text-sm md:text-base leading-relaxed mb-6">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/15 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.context}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 md:py-24 bg-muted/20 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12">
            
            <motion.p variants={fadeInUp} className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-4">
              ✦ Common Questions
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Frequently Asked Questions
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-lg mx-auto">
              Everything you need to know about SaShaktii and how we support you.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            {faqs && faqs.length > 0 ?
            <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq) =>
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-card rounded-2xl border border-border/50 px-6 data-[state=open]:border-secondary/30 transition-colors">
                
                    <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
              )}
              </Accordion> :

            <p className="text-center text-muted-foreground">Loading...</p>
            }
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mt-8">
            <Button asChild variant="outline" className="rounded-xl border-primary/30 text-primary">
              <Link to="/faq">View All FAQs</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default Index;