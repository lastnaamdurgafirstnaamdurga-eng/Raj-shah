import React from "react";
import { Heart, Mail, MapPin, Phone, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-forest-dark text-ivory pt-16 pb-8 border-t border-gold-accent/15 relative overflow-hidden">
      {/* Subtle graphic accent */}
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-white/10 rounded-full border border-gold-accent/20">
                <Heart className="h-4.5 w-4.5 fill-gold-accent/10 text-gold-accent" />
              </span>
              <span className="font-serif text-lg font-bold tracking-widest text-gold-accent uppercase">
                Om Yog Wellness
              </span>
            </div>
            <p className="font-sans text-xs text-sage leading-relaxed font-light">
              Premium personal home yoga training. Providing therapeutic, alignment-focused Himalayan practices across Gurgaon with certified experts.
            </p>
            <div className="pt-2 text-xs text-sage space-y-1 font-mono">
              <div className="flex items-center space-x-2">
                <Phone className="h-3.5 w-3.5 text-gold-accent" />
                <span>+91 70270 27709</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5 text-gold-accent" />
                <span>info@omyogwellness.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold-accent uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-sage">
              {["#about", "#programs", "#benefits", "#why-choose-us", "#process", "#reviews", "#faq"].map((link) => {
                const label = link.replace("#", "").replace("-", " ");
                return (
                  <li key={link}>
                    <button
                      onClick={() => handleLinkClick(link)}
                      className="hover:text-gold-accent transition-colors uppercase tracking-wider text-[10px] font-bold cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Premium Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold-accent uppercase tracking-widest">
              Core Specialties
            </h4>
            <ul className="space-y-2 font-sans text-xs text-sage font-light">
              <li>Home Yoga Classes</li>
              <li>Ashtanga & Vinyasa</li>
              <li>Therapeutic Joint Care</li>
              <li>Prenatal & Postnatal</li>
              <li>Meditation & Pranayama</li>
              <li>Senior Citizen Yoga</li>
            </ul>
          </div>

          {/* Medical disclaimer */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold-accent uppercase tracking-widest flex items-center gap-1.5">
              <Shield className="h-4 w-4" />
              <span>Safety Disclaimer</span>
            </h4>
            <p className="font-sans text-[10px] text-sage/80 leading-relaxed font-light italic">
              All yoga, breathwork, and nutritional suggestions are designed for structural alignment and general wellness. Please consult with your licensed general physician before starting any physical regimen if you suffer from cardiac disorders or severe spine issues.
            </p>
          </div>

        </div>

        {/* Copyright and Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="font-sans text-[11px] text-sage font-light">
            © {currentYear} Om Yog Wellness. All rights reserved.
          </p>
          
          <div className="flex gap-4 font-sans text-[10px] text-sage/70 font-medium">
            <a href="#contact" className="hover:text-gold-accent">Privacy Policy</a>
            <span>•</span>
            <a href="#contact" className="hover:text-gold-accent">Terms of Service</a>
            <span>•</span>
            <a href="http://www.omyogwellness.com" target="_blank" rel="noreferrer" className="hover:text-gold-accent">www.omyogwellness.com</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
