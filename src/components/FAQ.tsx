import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQ_ITEMS } from "../data";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent flex items-center justify-center gap-1.5">
            <HelpCircle className="h-4.5 w-4.5 text-gold-accent" />
            <span>Resolving Your Queries</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest mt-2">
            Frequently Answered Questions
          </h2>
          <p className="font-sans text-sage text-sm font-light mt-4">
            Browse through the most common questions from Gurgaon residents seeking private personal home yoga training.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="bg-ivory/30 rounded-2xl border border-gold-accent/15 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer hover:bg-ivory/50 transition-colors"
                >
                  <h3 className="font-serif text-sm sm:text-base font-bold text-forest leading-relaxed">
                    {item.question}
                  </h3>
                  <div className={`p-2 rounded-full shrink-0 transition-colors ${isExpanded ? "bg-forest text-gold-accent" : "bg-forest/5 text-forest"}`}>
                    {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-gold-accent/10">
                        <p className="font-sans text-xs sm:text-sm text-sage leading-relaxed font-light">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
