import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { X, ZoomIn, ChevronLeft, ChevronRight, Image } from "lucide-react";

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["all", "Home Sessions", "Therapeutic", "Meditation"];

  const filteredItems = selectedFilter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedFilter);

  const openLightbox = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-ivory/50 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent flex items-center justify-center gap-1.5">
            <Image className="h-4.5 w-4.5 text-gold-accent" />
            <span>Curated Sanctuary Visuals</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            The Wellness Gallery
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            Observe the authentic, calm environments where Gurgaon residents revitalize their strength, balance, and inner stillness.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? "bg-forest text-ivory border border-gold-accent/20 shadow-md"
                  : "bg-white text-forest hover:bg-sage-light border border-gold-accent/5"
              }`}
            >
              {cat === "all" ? "All Captures" : cat}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="group relative rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gold-accent/10 hover:border-gold-accent/35 aspect-[4/3]"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6" />

                {/* Slide up content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 text-ivory">
                  <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold mt-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-2 font-sans text-[11px] text-sage-light font-light uppercase tracking-wider">
                    <ZoomIn className="h-4 w-4 text-gold-accent" />
                    <span>Expand Lightbox</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-forest-dark/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-ivory transition-all cursor-pointer border border-white/15"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Central Lightbox Slider */}
              <div className="relative max-w-5xl w-full aspect-video sm:aspect-auto sm:h-[75vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                {/* Left Arrow */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-ivory transition-all cursor-pointer border border-white/15 z-10"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                {/* Main image container */}
                <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
                  <motion.img
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    src={GALLERY_ITEMS[lightboxIndex].url}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="max-w-full max-h-[85%] object-contain rounded-2xl border border-gold-accent/20 shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Image info */}
                  <div className="text-center mt-4 space-y-1 text-ivory">
                    <span className="font-mono text-[10px] tracking-widest text-gold-accent uppercase font-bold">
                      {GALLERY_ITEMS[lightboxIndex].category}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold">
                      {GALLERY_ITEMS[lightboxIndex].title}
                    </h3>
                  </div>
                </div>

                {/* Right Arrow */}
                <button
                  onClick={nextImage}
                  className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-ivory transition-all cursor-pointer border border-white/15 z-10"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>

              {/* Slide dots */}
              <div className="flex gap-2 mt-4" onClick={(e) => e.stopPropagation()}>
                {GALLERY_ITEMS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      lightboxIndex === idx ? "w-6 bg-gold-accent" : "w-1.5 bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
