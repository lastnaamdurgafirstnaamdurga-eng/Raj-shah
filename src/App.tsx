import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import WhyHomeYoga from "./components/WhyHomeYoga";
import About from "./components/About";
import Programs from "./components/Programs";
import Benefits from "./components/Benefits";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import Stats from "./components/Stats";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import BreathingGuide from "./components/BreathingGuide";
import AIPersonalPlan from "./components/AIPersonalPlan";

import { MessageCircle, Calendar, Sparkles } from "lucide-react";

export default function App() {
  const [showBreathingGuide, setShowBreathingGuide] = useState(false);
  const [showAiPlanner, setShowAiPlanner] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState<string>("");

  // Smooth scroll helper that can also pre-populate form selections
  const handleScrollToBooking = (programName?: string) => {
    if (programName) {
      setPreselectedProgram(programName);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-ivory text-forest selection:bg-gold-accent/20 selection:text-forest-dark">
      
      {/* Background Decorative Ambiance Glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gold-accent/2 filter blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-sage/3 filter blur-[150px]" />
      </div>

      {/* Primary Layout Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation bar */}
        <Navbar 
          onBookClick={() => handleScrollToBooking()} 
          onAiPlannerClick={() => setShowAiPlanner(true)} 
        />

        {/* Dynamic Sections Grid */}
        <main className="flex-grow">
          
          {/* Section 1: Cinematic Hero */}
          <Hero 
            onBookClick={() => handleScrollToBooking()} 
            onGuideClick={() => setShowBreathingGuide(true)} 
          />

          {/* Section 2: Trust Bar */}
          <TrustBar />

          {/* Section 3: Why Choose Home Yoga */}
          <WhyHomeYoga />

          {/* Section 4: About Om Yog Wellness */}
          <About />

          {/* Section 5: Signature Yoga Programs */}
          <Programs onBookClick={(name) => handleScrollToBooking(name)} />

          {/* Section 6: Therapeutic Benefits science */}
          <Benefits />

          {/* Section 7: What Sets Us Apart */}
          <WhyChooseUs />

          {/* Section 8: Five Pillars Journey */}
          <Process />

          {/* Section 9: Customer Statistics */}
          <Stats />

          {/* Section 10: Verified Google reviews */}
          <Reviews />

          {/* Section 11: Masonry Visual Gallery */}
          <Gallery />

          {/* Section 12: Frequently Answered Questions */}
          <FAQ />

          {/* Section 13: Booking Contact Form with Map */}
          <Contact preselectedProgram={preselectedProgram} />

        </main>

        {/* Footer */}
        <Footer />

      </div>

      {/* Floating Sticky Conversion Action Widget */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Breathing Quick Link */}
        <button
          onClick={() => setShowBreathingGuide(true)}
          className="p-3 bg-white hover:bg-forest text-forest hover:text-gold-accent rounded-full border border-gold-accent/25 shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 group cursor-pointer"
          title="Daily Breath Synchronizer"
        >
          <Sparkles className="h-5 w-5 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-sans text-[10px] font-bold uppercase tracking-widest whitespace-nowrap group-hover:ml-2">
            Breath Break
          </span>
        </button>

        {/* AI Plan Coach Quick Link */}
        <button
          onClick={() => setShowAiPlanner(true)}
          className="p-3 bg-forest hover:bg-forest-light text-gold-accent rounded-full border border-gold-accent/15 shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 group cursor-pointer"
          title="Generate AI Yoga Plan"
        >
          <Sparkles className="h-5 w-5 text-gold-accent" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-sans text-[10px] font-bold uppercase tracking-widest text-ivory whitespace-nowrap group-hover:ml-2">
            AI Yoga Coach
          </span>
        </button>

        {/* Instant WhatsApp Sticky Anchor */}
        <a
          href="https://wa.me/917027027709?text=Namaste%20Om%20Yog%20Wellness%2C%20I%20would%20like%20to%20reserve%20a%20personal%20home%20yoga%20trial%20session."
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 group"
          title="WhatsApp Enquiry"
        >
          <MessageCircle className="h-6 w-6 fill-white/10" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-sans text-xs font-bold uppercase tracking-widest whitespace-nowrap group-hover:ml-2">
            WhatsApp Inquiry
          </span>
        </a>

        {/* Sticky Call Now Widget */}
        <button
          onClick={() => handleScrollToBooking()}
          className="px-5 py-3 bg-gradient-to-r from-gold-accent to-[#E0CEB8] text-forest font-sans text-[10px] font-extrabold uppercase tracking-widest rounded-full border border-gold-accent/20 shadow-lg flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
          <span>Book Free Trial</span>
        </button>
      </div>

      {/* FULL-SCREEN OVERLAYS (Breathing Space & AI Planner) */}
      <AnimatePresence>
        {showBreathingGuide && (
          <BreathingGuide onClose={() => setShowBreathingGuide(false)} />
        )}
        {showAiPlanner && (
          <AIPersonalPlan onClose={() => setShowAiPlanner(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
