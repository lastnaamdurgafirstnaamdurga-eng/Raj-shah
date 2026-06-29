import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, X, Shield, Dumbbell, Sparkles, Smile, Coffee, User } from "lucide-react";

export default function WhyHomeYoga() {
  const [activeTab, setActiveTab] = useState<"home" | "studio">("home");

  const homeAspects = [
    {
      title: "100% Individualized Pace",
      desc: "Every breath, transition, and hold is designed for your current heart rate, joint health, and energy levels. Zero compromises.",
      icon: <Smile className="h-5 w-5 text-gold-accent" />
    },
    {
      title: "Therapeutic Adaptations",
      desc: "Specific, medical-grade modifications for slip disc, cervical spondylitis, pregnancy, or weight issues. Guided by certified therapists.",
      icon: <Shield className="h-5 w-5 text-gold-accent" />
    },
    {
      title: "Absolute Time Efficiency",
      desc: "Save 60 minutes of Gurgaon traffic and parking stress. Your personal yoga sanctuary opens the second you are ready.",
      icon: <Coffee className="h-5 w-5 text-gold-accent" />
    },
    {
      title: "Pristine Personal Hygiene",
      desc: "Practice on your own personal mat, in a germ-free environment, under absolute sanitary and physical comfort.",
      icon: <Sparkles className="h-5 w-5 text-gold-accent" />
    }
  ];

  const studioAspects = [
    {
      title: "Generic Speed-runs",
      desc: "Instructors must teach to the lowest common denominator, leaving you either bored, lost, or risking standard injuries.",
      icon: <Dumbbell className="h-5 w-5 text-rose-500" />
    },
    {
      title: "Zero Personal Guidance",
      desc: "With 30+ students in a sweaty room, posture corrections are rare. A minor alignment error can easily trigger back or knee pain.",
      icon: <User className="h-5 w-5 text-rose-500" />
    },
    {
      title: "Gurgaon Commute Fatigue",
      desc: "Fighting dusty Cyber City or Sohna Road traffic before class raises cortisol, completely undoing the mental benefits of yoga.",
      icon: <X className="h-5 w-5 text-rose-500" />
    },
    {
      title: "Shared Equipment Concerns",
      desc: "Practicing on public mats soaked in the perspiration of hundreds of previous clients poses hygiene risks.",
      icon: <X className="h-5 w-5 text-rose-500" />
    }
  ];

  return (
    <section id="why-home-yoga" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-sage-light/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            A Better Way to Practice
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            Why Choose Personal Home Yoga?
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            In yoga, one size never fits all. Experience the immense physical and mental difference of true personal instruction in a customized home environment.
          </p>
        </div>

        {/* Tab Switcher for Mobile */}
        <div className="flex md:hidden justify-center mb-8 bg-sage-light/40 p-1.5 rounded-full max-w-xs mx-auto border border-gold-accent/10">
          <button
            onClick={() => setActiveTab("home")}
            className={`px-5 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === "home" ? "bg-forest text-ivory shadow-md" : "text-forest/60"
            }`}
          >
            Home Session
          </button>
          <button
            onClick={() => setActiveTab("studio")}
            className={`px-5 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === "studio" ? "bg-forest text-ivory shadow-md" : "text-forest/60"
            }`}
          >
            Public Studio
          </button>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Om Yog Home Yoga Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-3xl p-8 lg:p-10 border border-gold-accent/25 shadow-xl transition-all duration-500 bg-gradient-to-br from-ivory to-white ${
              activeTab === "studio" ? "hidden md:block opacity-40 blur-[1px]" : "block"
            }`}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gold-accent">
                  Om Yog Wellness
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mt-1">
                  Premium Personal Home Yoga
                </h3>
              </div>
              <span className="p-2.5 bg-forest text-gold-accent rounded-full border border-gold-accent/10">
                <Check className="h-5 w-5" />
              </span>
            </div>

            <div className="space-y-6">
              {homeAspects.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="p-2 bg-sage-light/50 rounded-lg shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-forest">{item.title}</h4>
                    <p className="font-sans text-xs text-sage mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Crowded Public Studio Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-3xl p-8 lg:p-10 border border-stone/20 bg-stone/10 transition-all duration-500 ${
              activeTab === "home" ? "hidden md:block opacity-45 grayscale-[20%]" : "block"
            }`}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-sage">
                  Gurgaon Commercial Gym
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest/80 mt-1">
                  Crowded Public Yoga Studio
                </h3>
              </div>
              <span className="p-2.5 bg-stone text-sage rounded-full">
                <X className="h-5 w-5" />
              </span>
            </div>

            <div className="space-y-6">
              {studioAspects.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="p-2 bg-white/50 rounded-lg shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-forest/70">{item.title}</h4>
                    <p className="font-sans text-xs text-sage mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
