import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { YOGA_PROGRAMS } from "../data";
import { ArrowUpRight, Flame, Heart, Sparkles, Activity, CheckCircle } from "lucide-react";

interface ProgramsProps {
  onBookClick: (programName: string) => void;
}

export default function Programs({ onBookClick }: ProgramsProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Grouped filters
  const filters = [
    { name: "All Programs", value: "all" },
    { name: "Therapeutic & Pain", value: "pain" },
    { name: "Weight Loss", value: "weight" },
    { name: "Women & Prenatal", value: "prenatal" },
    { name: "Mind & Meditation", value: "mind" },
    { name: "Corporate", value: "corporate" }
  ];

  const getFilteredPrograms = () => {
    if (selectedFilter === "all") return YOGA_PROGRAMS;
    if (selectedFilter === "pain") return YOGA_PROGRAMS.filter(p => p.id === "pain-relief");
    if (selectedFilter === "weight") return YOGA_PROGRAMS.filter(p => p.id === "weight-loss");
    if (selectedFilter === "prenatal") return YOGA_PROGRAMS.filter(p => p.id === "prenatal");
    if (selectedFilter === "mind") return YOGA_PROGRAMS.filter(p => p.id === "meditation-pranayama");
    if (selectedFilter === "corporate") return YOGA_PROGRAMS.filter(p => p.id === "corporate-yoga");
    return YOGA_PROGRAMS;
  };

  // Additional micro programmatic specifications requested in prompt
  const microList = [
    "Home Yoga Classes", "Personal Yoga Trainer", "Weight Loss Yoga", 
    "Prenatal Yoga", "Postnatal Yoga", "Back Pain Relief", 
    "Neck Pain Relief", "Meditation", "Pranayama", 
    "Stress Relief", "Corporate Yoga", "Senior Citizen Yoga", 
    "Kids Yoga", "Flexibility Training"
  ];

  return (
    <section id="programs" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-sage-light/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            Custom Handcrafted Disciplines
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            Signature Yoga Programs
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            Every program is custom tailored with high-precision adjustments to meet your physiological needs right in your living room.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setSelectedFilter(filter.value);
                setExpandedId(null);
              }}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedFilter === filter.value
                  ? "bg-forest text-ivory shadow-lg shadow-forest/10 border border-gold-accent/25"
                  : "bg-sage-light/30 text-forest hover:bg-sage-light/60 border border-transparent"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          <AnimatePresence mode="popLayout">
            {getFilteredPrograms().map((program) => {
              const isExpanded = expandedId === program.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  key={program.id}
                  className="bg-ivory/40 rounded-3xl overflow-hidden border border-gold-accent/15 hover:border-gold-accent/40 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Program Thumbnail */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm border border-gold-accent/15 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold text-forest">
                        {program.duration}
                      </div>
                      <div className="absolute bottom-4 left-4 bg-forest text-gold-accent border border-gold-accent/10 px-3 py-1 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase">
                        {program.intensity} intensity
                      </div>
                    </div>

                    {/* Program Content */}
                    <div className="p-6 sm:p-8 space-y-4">
                      <h3 className="font-serif text-xl font-bold text-forest group-hover:text-gold-accent transition-colors">
                        {program.title}
                      </h3>
                      <p className="font-sans text-xs text-sage font-light leading-relaxed">
                        {program.description}
                      </p>

                      {/* Benefits Accordion inside card */}
                      <div className="pt-2">
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : program.id)}
                          className="font-mono text-[10px] tracking-widest font-bold uppercase text-gold-accent hover:text-gold-accent-dark flex items-center gap-1 cursor-pointer"
                        >
                          {isExpanded ? "Hide therapeutic benefits" : "View therapeutic benefits"}
                          <ArrowUpRight className={`h-3 w-3 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden mt-3 pt-3 border-t border-gold-accent/10 space-y-2"
                            >
                              {program.benefits.map((ben, bIdx) => (
                                <div key={bIdx} className="flex items-start gap-2">
                                  <CheckCircle className="h-4 w-4 text-gold-accent shrink-0 mt-0.5" />
                                  <span className="font-sans text-[11px] text-forest font-medium">{ben}</span>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Booking CTA inside card */}
                  <div className="p-6 sm:p-8 pt-0 mt-auto">
                    <button
                      onClick={() => onBookClick(program.title)}
                      className="w-full py-3 bg-forest hover:bg-forest-light text-ivory font-sans text-xs font-bold uppercase tracking-widest rounded-full border border-gold-accent/20 transition-all duration-300"
                    >
                      Enquire Program
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Elegant All-inclusive Micro Services Bar */}
        <div className="mt-20 border-t border-gold-accent/15 pt-12">
          <div className="text-center mb-6">
            <h4 className="font-serif text-lg font-bold text-forest">
              Our Complete Specialized Domain Expertise
            </h4>
            <p className="font-sans text-xs text-sage font-light">
              Providing holistic customized practices for any physical requirement in Gurgaon.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {microList.map((srv, sIdx) => (
              <span
                key={sIdx}
                className="bg-ivory border border-gold-accent/10 hover:border-gold-accent/30 text-forest px-4 py-2 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 flex items-center space-x-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                <span>{srv}</span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
