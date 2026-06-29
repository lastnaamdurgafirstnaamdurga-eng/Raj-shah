import React, { useState, useEffect } from "react";
import { motion, useScroll } from "motion/react";
import { Menu, X, Phone, Heart } from "lucide-react";

interface NavbarProps {
  onBookClick: () => void;
  onAiPlannerClick: () => void;
}

export default function Navbar({ onBookClick, onAiPlannerClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Benefits", href: "#benefits" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Process", href: "#process" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-accent origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/90 backdrop-blur-md shadow-sm border-b border-gold-accent/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center space-x-2"
            >
              <span className="p-2 bg-forest text-gold-accent rounded-full border border-gold-accent/20">
                <Heart className="h-5 w-5 fill-gold-accent/20" />
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-forest uppercase">
                  Om Yog Wellness
                </span>
                <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase -mt-1">
                  Premium Home Yoga
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-sans text-sm font-medium text-forest/80 hover:text-gold-accent transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-accent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={onAiPlannerClick}
                className="font-sans text-xs font-semibold tracking-wider uppercase text-gold-accent hover:text-gold-accent-dark transition-colors"
              >
                AI Yoga Coach
              </button>
              <button
                onClick={onBookClick}
                className="px-5 py-2.5 bg-forest hover:bg-forest-light text-ivory font-sans text-xs font-semibold tracking-wider uppercase rounded-full border border-gold-accent/20 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                Book Free Trial
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-3">
              <button
                onClick={onAiPlannerClick}
                className="font-sans text-[11px] font-bold tracking-wider uppercase text-gold-accent border border-gold-accent/20 px-3 py-1 rounded-full bg-forest/5"
              >
                AI Coach
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full text-forest hover:bg-forest/5 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden bg-ivory/95 backdrop-blur-md border-b border-gold-accent/10 overflow-hidden"
        >
          <div className="px-4 pt-2 pb-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="block px-3 py-2 rounded-md font-sans text-base font-medium text-forest/80 hover:text-gold-accent hover:bg-forest/5 transition-all"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col space-y-3 px-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onAiPlannerClick();
                }}
                className="w-full py-3 bg-white text-gold-accent border border-gold-accent/30 font-sans text-sm font-semibold tracking-wider uppercase rounded-full text-center"
              >
                ✨ AI Yoga Planner
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onBookClick();
                }}
                className="w-full py-3 bg-forest text-ivory font-sans text-sm font-semibold tracking-wider uppercase rounded-full text-center shadow-md"
              >
                Book Free Trial
              </button>
            </div>
          </div>
        </motion.div>
      </nav>
    </>
  );
}
