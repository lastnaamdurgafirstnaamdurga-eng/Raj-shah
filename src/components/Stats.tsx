import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, Smile, Star, Trophy } from "lucide-react";

export default function Stats() {
  const [clients, setClients] = useState(0);
  const [programs, setPrograms] = useState(0);

  // Animated increment values simulating load or viewport entry
  useEffect(() => {
    const clientsTimer = setInterval(() => {
      setClients((prev) => {
        if (prev >= 134) {
          clearInterval(clientsTimer);
          return 134;
        }
        return prev + 4;
      });
    }, 30);

    const programsTimer = setInterval(() => {
      setPrograms((prev) => {
        if (prev >= 12) {
          clearInterval(programsTimer);
          return 12;
        }
        return prev + 1;
      });
    }, 100);

    return () => {
      clearInterval(clientsTimer);
      clearInterval(programsTimer);
    };
  }, []);

  const statItems = [
    {
      id: "stat1",
      value: `${clients}+`,
      label: "Happy Clients",
      desc: "Deeply transformed healthy lives in Gurgaon",
      icon: <Smile className="h-6 w-6 text-gold-accent" />
    },
    {
      id: "stat2",
      value: "100%",
      label: "Personal Attention",
      desc: "One-on-one custom posture corrections",
      icon: <Heart className="h-6 w-6 text-gold-accent" />
    },
    {
      id: "stat3",
      value: "5.0★",
      label: "Google Rating",
      desc: "Based on 134 verified customer audits",
      icon: <Star className="h-6 w-6 text-gold-accent fill-gold-accent/20" />
    },
    {
      id: "stat4",
      value: `${programs}+`,
      label: "Yoga Programs",
      desc: "Therapeutic alignments designed for goals",
      icon: <Trophy className="h-6 w-6 text-gold-accent" />
    }
  ];

  return (
    <section className="py-20 bg-forest text-ivory relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-1/4 left-10 w-92 h-92 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statItems.map((item, index) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-accent/20 transition-all duration-300"
            >
              <div className="p-3 bg-white/10 rounded-full mb-4">
                {item.icon}
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-accent via-[#F3E5D8] to-gold-accent">
                {item.value}
              </h3>
              <h4 className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest text-ivory mt-2">
                {item.label}
              </h4>
              <p className="font-sans text-[10px] sm:text-xs text-sage mt-1 font-light max-w-[180px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
