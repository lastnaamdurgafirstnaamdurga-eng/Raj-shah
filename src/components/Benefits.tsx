import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BENEFITS } from "../data";
import { Sparkles, Compass, Flame, Wind, ShieldCheck, Moon, Heart } from "lucide-react";

export default function Benefits() {
  const [selectedId, setSelectedId] = useState<string>("flexibility");

  const benefitDetails: Record<string, {
    asanas: string[];
    pranayama: string;
    ayurvedicTip: string;
    scientificStat: string;
  }> = {
    flexibility: {
      asanas: ["Paschimottanasana (Seated Forward Fold)", "Eka Pada Rajakapotasana (Pigeon Pose)", "Trikonasana (Triangle Pose)"],
      pranayama: "Nadi Shodhana (Alternate Nostril Breathing) to release deep muscle tension.",
      ayurvedicTip: "Incorporate organic cold-pressed sesame oil massages (Abhyanga) to lubricate tight connective joints.",
      scientificStat: "35% increase in lower spine and hamstring range of motion in just 4 weeks of consistent personal practice."
    },
    weight: {
      asanas: ["Surya Namaskar (Dynamic Sun Salutations)", "Navasana (Boat Pose)", "Phalakasana (Plank Sequence)"],
      pranayama: "Kapalbhati (Breath of Fire) to stimulate thyroid gland activity and fire up Agni (digestion).",
      ayurvedicTip: "Sip warm ginger-lemon water 30 minutes before sunrise to burn accumulated toxins (Ama).",
      scientificStat: "Sustained high-energy Ashtanga yoga increases metabolic calorie burning rate by up to 240% during session."
    },
    stress: {
      asanas: ["Balasana (Child's Pose)", "Uttanasana (Standing Forward Fold)", "Viparita Karani (Legs-Up-The-Wall)"],
      pranayama: "Bhramari (Humming Bee Breath) to activate the vagus nerve and initiate immediate mental deceleration.",
      ayurvedicTip: "Incorporate Ashwagandha herbs in warm almond milk before sleep to normalize adrenal cortex functions.",
      scientificStat: "Cortisol (primary stress hormone) levels drop by 31% after 15 minutes of structured restorative yoga."
    },
    posture: {
      asanas: ["Bhujangasana (Cobra Pose)", "Tadasana (Mountain Pose Alignment)", "Dhanurasana (Bow Pose)"],
      pranayama: "Ujjayi Breath (Victorious Breath) to stabilize and expand thoracic chest cavities.",
      ayurvedicTip: "Apply light warm Mahanarayan oil to deep paraspinal muscles to dissolve thoracic trigger knots.",
      scientificStat: "Restores natural physiological curves of the cervical and lumbar spine, mitigating 90% of desk-sitting fatigue."
    },
    sleep: {
      asanas: ["Supta Baddha Konasana (Reclining Butterfly)", "Savasana (Corpse Pose with Sensory Withdrawal)", "Ananda Balasana (Happy Baby)"],
      pranayama: "Chandra Bhedana (Left Nostril Breathing) to activate the parasympathetic cooling channel (Ida Nadi).",
      ayurvedicTip: "Gently massage the soles of your feet with warm Brahmi oil (Padabhyanga) before sleeping.",
      scientificStat: "Deep Savasana / Yoga Nidra sessions trigger slow-wave delta brainwaves, multiplying sleep restoration efficiency."
    },
    energy: {
      asanas: ["Virabhadrasana II (Warrior Pose)", "Ustrasana (Camel Pose Backbend)", "Adho Mukha Svanasana (Downward Dog)"],
      pranayama: "Bhastrika (Bellows Breath) for rapid oxygenation of cellular mitochondria.",
      ayurvedicTip: "Take one tablespoon of organic chyawanprash in the morning to fuel cellular oxygen transportation.",
      scientificStat: "Improves vital lung capacity by up to 18%, supplying sustained fresh oxygen directly to the frontal lobes."
    }
  };

  const currentDetail = benefitDetails[selectedId];

  // Helper to map icons dynamically
  const getIcon = (id: string) => {
    switch (id) {
      case "flexibility": return <Compass className="h-6 w-6 text-gold-accent" />;
      case "weight": return <Flame className="h-6 w-6 text-gold-accent" />;
      case "stress": return <Wind className="h-6 w-6 text-gold-accent" />;
      case "posture": return <ShieldCheck className="h-6 w-6 text-gold-accent" />;
      case "sleep": return <Moon className="h-6 w-6 text-gold-accent" />;
      case "energy": return <Heart className="h-6 w-6 text-gold-accent" />;
      default: return <Sparkles className="h-6 w-6 text-gold-accent" />;
    }
  };

  return (
    <section id="benefits" className="py-24 bg-ivory/30 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-10 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            Holistic Physiological Shift
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            The Science of Personal Healing
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            Yoga is a precise technology. Click any core benefit category below to explore its specific asanas, breath parameters, and scientific backing.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Categories */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {BENEFITS.map((benefit) => (
              <button
                key={benefit.id}
                onClick={() => setSelectedId(benefit.id)}
                className={`text-left p-6 rounded-3xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                  selectedId === benefit.id
                    ? "bg-white border-gold-accent/40 shadow-lg scale-102"
                    : "bg-white/50 border-gold-accent/10 hover:border-gold-accent/25"
                }`}
              >
                <div className={`p-3 rounded-full ${selectedId === benefit.id ? "bg-forest text-ivory" : "bg-forest/5 text-forest"}`}>
                  {getIcon(benefit.id)}
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold text-forest uppercase tracking-wider">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs text-sage mt-1 line-clamp-2">
                    {benefit.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Visual Interactive Interactive Dashboard */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 sm:p-10 border border-gold-accent/25 shadow-xl space-y-8"
              >
                {/* Header info */}
                <div className="border-b border-gold-accent/15 pb-6">
                  <div className="inline-flex items-center space-x-2 bg-forest/5 px-3.5 py-1.5 rounded-full border border-gold-accent/10 mb-3">
                    {getIcon(selectedId)}
                    <span className="font-sans text-[11px] font-semibold text-forest uppercase tracking-widest">
                      {BENEFITS.find(b => b.id === selectedId)?.title}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                    Therapeutic Execution Plan
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-sage mt-1 font-light leading-relaxed">
                    {BENEFITS.find(b => b.id === selectedId)?.description}
                  </p>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Recommended postures */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] tracking-widest font-bold text-gold-accent uppercase">
                      Recommended Postures (Asanas)
                    </h4>
                    <ul className="space-y-2">
                      {currentDetail.asanas.map((pose, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-forest font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-accent shrink-0 mt-2" />
                          <span>{pose}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Breathwork */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] tracking-widest font-bold text-gold-accent uppercase">
                      Specific Breath Therapy (Pranayama)
                    </h4>
                    <p className="font-sans text-xs text-sage leading-relaxed">
                      {currentDetail.pranayama}
                    </p>
                  </div>

                </div>

                {/* Additional details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gold-accent/15">
                  
                  {/* Ayurvedic tips */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] tracking-widest font-bold text-gold-accent uppercase">
                      Ayurvedic Alignment Tip
                    </h4>
                    <p className="font-sans text-xs text-sage leading-relaxed italic">
                      "{currentDetail.ayurvedicTip}"
                    </p>
                  </div>

                  {/* Scientific proof */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] tracking-widest font-bold text-gold-accent uppercase">
                      Scientific Validation
                    </h4>
                    <div className="bg-sage-light/30 border border-gold-accent/10 p-4 rounded-2xl">
                      <p className="font-sans text-xs text-forest font-semibold leading-relaxed">
                        {currentDetail.scientificStat}
                      </p>
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
