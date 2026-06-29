import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Sparkles, MessageCircle, Phone, ArrowDown, ChevronRight } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
  onGuideClick: () => void;
}

export default function Hero({ onBookClick, onGuideClick }: HeroProps) {
  const [breathState, setBreathState] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Simple breathing sync loop
  useEffect(() => {
    let breathTimer: NodeJS.Timeout;
    const runBreathing = () => {
      setBreathState("Inhale");
      breathTimer = setTimeout(() => {
        setBreathState("Hold");
        breathTimer = setTimeout(() => {
          setBreathState("Exhale");
          breathTimer = setTimeout(runBreathing, 4000); // Exhale 4s
        }, 4000); // Hold 4s
      }, 4000); // Inhale 4s
    };

    runBreathing();
    return () => clearTimeout(breathTimer);
  }, []);

  // Mouse move handler for premium parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Trigger smooth scroll down to about
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest pt-16">
      {/* Background Cinematic Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/luxury_home_yoga_hero_1782729989310.jpg"
          alt="Luxury Home Yoga Gurgaon"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-95 contrast-105"
          referrerPolicy="no-referrer"
        />
        {/* Soft designer gradient + vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark via-transparent to-forest-dark opacity-80" />
      </div>

      {/* Decorative Floating Luxury Circles */}
      <div 
        className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-3xl mix-blend-screen pointer-events-none"
        style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
      />
      <div 
        className="absolute bottom-1/4 right-10 w-[450px] h-[450px] rounded-full bg-sage/5 filter blur-3xl mix-blend-screen pointer-events-none"
        style={{ transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)` }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-8">
            {/* High-end Agency Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 bg-ivory/10 backdrop-blur-md px-4 py-2 rounded-full border border-gold-accent/20"
            >
              <Sparkles className="h-4 w-4 text-gold-accent" />
              <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-ivory">
                The Luxury Home Sanctuary
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory leading-[1.1]"
            >
              Personal Yoga <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-accent via-[#F3E5D8] to-gold-accent">
                At Home
              </span>{" "}
              In Gurgaon
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="font-sans text-base sm:text-lg text-sage-light max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              Personalized yoga sessions designed for weight loss, flexibility, back pain relief, meditation, and complete wellness—all in the absolute comfort of your home.
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-accent to-[#E0CEB8] text-forest font-sans text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-gold-accent/15 hover:shadow-gold-accent/25 hover:scale-105 active:scale-98 transition-all duration-300 cursor-pointer"
              >
                Book Free Trial
              </button>

              <a
                href="https://wa.me/917027027709?text=Namaste%20Om%20Yog%20Wellness%2C%20I%20would%20like%20to%20inquire%20about%20personal%20home%20yoga%20classes."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-4 bg-white/10 hover:bg-white/15 text-ivory font-sans text-xs font-semibold uppercase tracking-widest rounded-full border border-white/15 flex items-center justify-center space-x-2 transition-all duration-300"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 fill-emerald-400/10" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="tel:+917027027709"
                className="w-full sm:w-auto px-6 py-4 bg-white/5 hover:bg-white/10 text-ivory font-sans text-xs font-semibold uppercase tracking-widest rounded-full border border-white/5 flex items-center justify-center space-x-2 transition-all duration-300"
              >
                <Phone className="h-4 w-4 text-gold-accent" />
                <span>Call Now</span>
              </a>
            </motion.div>
          </div>

          {/* Breathing Bubble Feature */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative flex flex-col items-center justify-center w-72 h-72 sm:w-80 sm:h-80"
            >
              {/* Outer Pulsing Breathing Ring */}
              <div className="absolute inset-0 rounded-full border border-gold-accent/10 pointer-events-none" />
              
              {/* Breathing Glow Sphere */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={breathState}
                  initial={{ scale: breathState === "Inhale" ? 0.8 : breathState === "Hold" ? 1.2 : 1.2, opacity: 0.3 }}
                  animate={{ scale: breathState === "Inhale" ? 1.2 : breathState === "Hold" ? 1.2 : 0.8, opacity: 0.6 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 4, ease: "easeInOut" }}
                  className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-gold-accent/15 via-sage/10 to-transparent blur-xl"
                />
              </AnimatePresence>

              {/* Central Solid Breathing Core */}
              <motion.div
                animate={{
                  scale: breathState === "Inhale" ? [1, 1.15] : breathState === "Hold" ? 1.15 : [1.15, 1],
                }}
                transition={{ duration: 4, ease: "easeInOut" }}
                onClick={onGuideClick}
                className="relative w-44 h-44 rounded-full bg-ivory/10 backdrop-blur-lg border border-gold-accent/20 flex flex-col items-center justify-center text-center cursor-pointer group shadow-2xl hover:border-gold-accent/45 transition-all duration-500"
              >
                {/* Embedded Logo */}
                <img
                  src="/src/assets/images/minimal_gold_lotus_1782730016761.jpg"
                  alt="OM YOG logo"
                  className="w-12 h-12 object-contain rounded-full border border-gold-accent/25 opacity-80"
                  referrerPolicy="no-referrer"
                />
                
                {/* Breathing Cue Text */}
                <div className="mt-3 font-serif text-sm tracking-widest text-gold-accent uppercase font-medium h-5">
                  {breathState}
                </div>
                <div className="font-mono text-[9px] tracking-widest text-ivory/60 uppercase mt-0.5 group-hover:text-gold-accent transition-colors">
                  Take a Breath
                </div>

                {/* Subtle Play Icon overlay */}
                <div className="absolute inset-0 bg-forest/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4">
                  <Play className="h-7 w-7 text-gold-accent fill-gold-accent/20" />
                  <span className="font-sans text-[10px] uppercase tracking-widest text-ivory font-bold mt-2 text-center">
                    Full Breathing Space
                  </span>
                </div>
              </motion.div>

              {/* Accompanying Floating Label */}
              <div className="absolute -bottom-8 bg-ivory/5 backdrop-blur-sm border border-gold-accent/10 px-4 py-2 rounded-full flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-wider text-sage-light uppercase">
                  Daily Breath Synchronizer
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center justify-center text-sage-light hover:text-gold-accent transition-colors duration-300 cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase mb-1">Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
