import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Heart, Settings, ShieldCheck, Sun } from "lucide-react";

export default function Process() {
  const steps = [
    {
      step: "01",
      title: "Book Trial Session",
      description: "Schedule your initial personal trial session online or via WhatsApp. We coordinate and dispatch a certified specialist.",
      icon: <MessageSquare className="h-5 w-5 text-gold-accent" />
    },
    {
      step: "02",
      title: "Physiological Audit",
      description: "Our therapist analyzes your physical range, joint stiffness, posture alignment, and maps out specific therapeutic goals.",
      icon: <ShieldCheck className="h-5 w-5 text-gold-accent" />
    },
    {
      step: "03",
      title: "Customized Yoga Plan",
      description: "We design a 100% personalized weekly syllabus focusing on targeted asanas, breathing ratios, and nutritional advice.",
      icon: <Settings className="h-5 w-5 text-gold-accent" />
    },
    {
      step: "04",
      title: "Sanctuary Home Visits",
      description: "Practice in complete comfort. Your instructor guides your movements and posture alignments right in your living room.",
      icon: <Heart className="h-5 w-5 text-gold-accent" />
    },
    {
      step: "05",
      title: "Vital Lifestyle Shift",
      description: "Enjoy physical decompression, core metabolic stabilization, deep spinal relief, and vital everyday longevity.",
      icon: <Sun className="h-5 w-5 text-gold-accent" />
    }
  ];

  return (
    <section id="process" className="py-24 bg-ivory/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-sage-light/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            Five Pillars of Shift
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            The Transformation Journey
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            We guide you step-by-step from initial posture evaluation to vital full-body integration and mental tranquility.
          </p>
        </div>

        {/* Steps Layout */}
        <div className="relative">
          {/* Connecting Line for Large Screens */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-gradient-to-r from-gold-accent/10 via-gold-accent/30 to-gold-accent/10 transform -translate-y-1/2 -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-gold-accent/15 shadow-md hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between h-full"
              >
                <div>
                  {/* Step Badge */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs font-bold tracking-widest text-gold-accent">
                      STEP {step.step}
                    </span>
                    <div className="p-2.5 bg-forest/5 rounded-xl group-hover:bg-forest group-hover:text-ivory transition-all duration-300">
                      <span className="group-hover:text-gold-accent transition-colors">
                        {step.icon}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-forest group-hover:text-gold-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs text-sage mt-2.5 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                {/* Staggered progress dot for connector visualization */}
                <div className="hidden lg:block absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-12">
                  <div className="w-4 h-4 rounded-full bg-white border-2 border-gold-accent/30 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
