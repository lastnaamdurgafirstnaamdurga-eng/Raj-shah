import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GOOGLE_REVIEWS } from "../data";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from "lucide-react";

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length);
  };

  const current = GOOGLE_REVIEWS[activeIndex];

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-sage-light/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Google Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
              Uncompromising Customer Delight
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
              What Gurgaon Says About Us
            </h2>
            <p className="font-sans text-sage text-sm sm:text-base font-light leading-relaxed">
              Read real stories of pain relief, health reclamation, and mental tranquility from neighbors in DLF, Golf Course Road, and Sohna Road.
            </p>
          </div>

          {/* Google Ratings Trust Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="bg-ivory/60 rounded-3xl p-6 sm:p-8 border border-gold-accent/20 flex flex-col sm:flex-row items-center gap-6 shadow-md">
              <div className="flex flex-col items-center sm:items-start">
                <div className="flex items-center gap-1.5 bg-forest text-gold-accent font-mono text-xl font-extrabold px-3.5 py-1 rounded-2xl border border-gold-accent/15">
                  5.0 <Star className="h-4.5 w-4.5 fill-gold-accent text-gold-accent shrink-0" />
                </div>
                <div className="flex gap-0.5 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold-accent text-gold-accent" />
                  ))}
                </div>
                <span className="font-sans text-[11px] text-sage font-bold uppercase tracking-widest mt-1.5">
                  Verified Google Rating
                </span>
              </div>
              <div className="w-px h-16 bg-gold-accent/20 hidden sm:block" />
              <div className="text-center sm:text-left">
                <div className="font-serif text-3xl font-extrabold text-forest">134+</div>
                <div className="font-sans text-xs text-sage font-medium mt-1">
                  100% Five-Star User Reviews
                </div>
                <div className="font-sans text-[10px] text-gold-accent font-bold uppercase tracking-wider mt-1 flex items-center justify-center sm:justify-start gap-1">
                  <MessageSquare className="h-3 w-3" /> Serving Gurgaon Since 2020
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12 mt-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="bg-ivory/40 rounded-4xl p-8 sm:p-12 border border-gold-accent/20 shadow-xl relative"
            >
              {/* Luxury Quote Indicator */}
              <div className="absolute -top-6 left-12 p-3 bg-forest text-gold-accent rounded-2xl border border-gold-accent/15">
                <Quote className="h-6 w-6 transform rotate-180 fill-gold-accent/10" />
              </div>

              <div className="space-y-6">
                {/* Star rating */}
                <div className="flex gap-0.5 pt-4">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-gold-accent text-gold-accent" />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="font-sans text-sm sm:text-base text-forest font-light leading-relaxed italic">
                  "{current.text}"
                </p>

                {/* Customer Profile Row */}
                <div className="flex items-center gap-4 pt-6 border-t border-gold-accent/10">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-12 h-12 rounded-full object-cover object-center border border-gold-accent/20 shadow-inner"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-base font-bold text-forest leading-snug">
                      {current.name}
                    </h4>
                    <p className="font-sans text-xs text-sage font-medium leading-normal">
                      {current.role} • <span className="text-gold-accent-dark">{current.location}</span>
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-sage/60 font-medium ml-auto hidden sm:inline">
                    {current.date}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrows */}
          <div className="flex justify-center items-center space-x-6 mt-8">
            <button
              onClick={prevReview}
              className="p-3 bg-white rounded-full border border-gold-accent/15 hover:border-gold-accent hover:bg-forest hover:text-ivory text-forest transition-all duration-300 shadow-md cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex space-x-1.5">
              {GOOGLE_REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? "w-6 bg-gold-accent" : "w-2 bg-stone/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextReview}
              className="p-3 bg-white rounded-full border border-gold-accent/15 hover:border-gold-accent hover:bg-forest hover:text-ivory text-forest transition-all duration-300 shadow-md cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
