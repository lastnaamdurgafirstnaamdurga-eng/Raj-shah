import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Pause, RotateCcw, Heart, Sparkles, Wind } from "lucide-react";

interface BreathingGuideProps {
  onClose: () => void;
}

interface BreathPattern {
  name: string;
  inhale: number;
  hold1: number;
  exhale: number;
  hold2: number;
  description: string;
}

const BREATH_PATTERNS: BreathPattern[] = [
  {
    name: "Calm & Anxiety Relief (4-4-4-4 Box)",
    inhale: 4,
    hold1: 4,
    exhale: 4,
    hold2: 4,
    description: "Saturates body with carbon dioxide, instantly resetting vago-tonal stress pathways. Ideal for general anxiety release."
  },
  {
    name: "Deep Restorative Sleep (4-7-8 Pranayama)",
    inhale: 4,
    hold1: 7,
    exhale: 8,
    hold2: 0,
    description: "Lineage technique to force heart-rate deceleration and clear hyperactive beta brainwave activity before sleeping."
  },
  {
    name: "Focus & Energy Booster (5-0-5-0 Breath)",
    inhale: 5,
    hold1: 0,
    exhale: 5,
    hold2: 0,
    description: "Clears residual thoracic toxins, maximizing alveolar surface absorption. Fuels intellectual mental endurance."
  }
];

export default function BreathingGuide({ onClose }: BreathingGuideProps) {
  const [selectedPattern, setSelectedPattern] = useState<BreathPattern>(BREATH_PATTERNS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Rest">("Inhale");
  const [secondsLeft, setSecondsLeft] = useState(selectedPattern.inhale);
  const [totalBreathsCompleted, setTotalBreathsCompleted] = useState(0);

  useEffect(() => {
    // Reset timer when pattern switches
    setIsPlaying(false);
    setPhase("Inhale");
    setSecondsLeft(selectedPattern.inhale);
    setTotalBreathsCompleted(0);
  }, [selectedPattern]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // Transition phases
            if (phase === "Inhale") {
              if (selectedPattern.hold1 > 0) {
                setPhase("Hold");
                return selectedPattern.hold1;
              } else {
                setPhase("Exhale");
                return selectedPattern.exhale;
              }
            } else if (phase === "Hold") {
              setPhase("Exhale");
              return selectedPattern.exhale;
            } else if (phase === "Exhale") {
              if (selectedPattern.hold2 > 0) {
                setPhase("Rest");
                return selectedPattern.hold2;
              } else {
                setTotalBreathsCompleted((b) => b + 1);
                setPhase("Inhale");
                return selectedPattern.inhale;
              }
            } else {
              // From Rest back to Inhale
              setTotalBreathsCompleted((b) => b + 1);
              setPhase("Inhale");
              return selectedPattern.inhale;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isPlaying, phase, selectedPattern]);

  // Helper to determine active background pulsing scale
  const getCircleScale = () => {
    if (!isPlaying) return 1;
    if (phase === "Inhale") {
      const progress = (selectedPattern.inhale - secondsLeft) / selectedPattern.inhale;
      return 1 + progress * 0.45; // Expand up to 1.45
    }
    if (phase === "Hold") return 1.45;
    if (phase === "Exhale") {
      const progress = secondsLeft / selectedPattern.exhale;
      return 1 + progress * 0.45; // Contract back to 1
    }
    return 1;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-forest-dark/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 text-ivory"
    >
      {/* Top Bar controls */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
        <div className="flex items-center space-x-2">
          <Wind className="h-5 w-5 text-gold-accent animate-pulse" />
          <span className="font-serif text-sm tracking-widest text-gold-accent uppercase font-semibold">
            Om Yog Pranayama Studio
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-ivory border border-white/10 transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-8">
        
        {/* Left Side: Interactive circular visualizer */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            
            {/* Pulsing Breathing Background Circle */}
            <motion.div
              animate={{ scale: getCircleScale() }}
              transition={{ duration: 1, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold-accent/15 via-sage/10 to-transparent blur-2xl"
            />

            {/* Glowing Border Circle */}
            <motion.div
              animate={{ scale: getCircleScale() }}
              transition={{ duration: 1, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-gold-accent/30 flex items-center justify-center"
            />

            {/* Central Control Core */}
            <div className="relative w-48 h-48 rounded-full bg-ivory/10 backdrop-blur-lg border border-gold-accent/25 shadow-2xl flex flex-col items-center justify-center text-center">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-1"
                >
                  <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold">
                    {isPlaying ? "Active Therapy" : "Standby"}
                  </span>
                  <h3 className="font-serif text-2xl font-bold tracking-widest uppercase">
                    {phase}
                  </h3>
                  <div className="font-sans text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-accent to-white">
                    {secondsLeft}s
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Inhale/Exhale status ring */}
              <div className="absolute bottom-6 font-mono text-[9px] tracking-widest text-sage uppercase">
                Breaths: {totalBreathsCompleted}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-4 mt-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-6 py-3 bg-gradient-to-r from-gold-accent to-[#E0CEB8] text-forest font-sans text-xs font-bold uppercase tracking-widest rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" /> Start Breath
                </>
              )}
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setPhase("Inhale");
                setSecondsLeft(selectedPattern.inhale);
                setTotalBreathsCompleted(0);
              }}
              className="p-3 bg-white/10 hover:bg-white/15 border border-white/10 rounded-full text-ivory transition-all cursor-pointer"
              title="Reset Session"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Configuration & Medical Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
              Vagus Nerve Optimization
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
              Select Breath Rhythm
            </h2>
            <p className="font-sans text-xs text-sage font-light leading-relaxed">
              Pranayama modulates the autonomic nervous system. Select a structured, scientific respiratory ratio below to match your mental objectives.
            </p>
          </div>

          {/* Pattern Buttons */}
          <div className="space-y-3">
            {BREATH_PATTERNS.map((pat) => (
              <button
                key={pat.name}
                onClick={() => setSelectedPattern(pat)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col space-y-1.5 cursor-pointer ${
                  selectedPattern.name === pat.name
                    ? "bg-white/10 border-gold-accent/40 shadow-inner"
                    : "bg-white/5 border-white/5 hover:border-gold-accent/20"
                }`}
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-sm font-bold text-ivory">
                    {pat.name}
                  </h4>
                  <span className="font-mono text-[9px] tracking-wider text-gold-accent uppercase font-bold">
                    {pat.inhale}s-{pat.hold1}s-{pat.exhale}s-{pat.hold2}s
                  </span>
                </div>
                <p className="font-sans text-[11px] text-sage font-light leading-relaxed">
                  {pat.description}
                </p>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <Sparkles className="h-4.5 w-4.5 text-gold-accent shrink-0 mt-0.5" />
            <p className="font-sans text-[10px] text-sage-light leading-relaxed">
              <strong>Acharya Guidance:</strong> Sit erect with your shoulders relaxed. Take smooth, silent breaths through your nostrils only. Never strain or force your lungs.
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
