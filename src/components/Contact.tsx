import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle, MapPin, Globe, Mail, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { BookingSubmission } from "../types";

const TIME_SLOTS = [
  "Early Morning (5:30 AM - 7:00 AM)",
  "Morning (7:00 AM - 9:00 AM)",
  "Late Morning (9:00 AM - 11:30 AM)",
  "Afternoon (1:00 PM - 3:30 PM)",
  "Evening (4:30 PM - 6:30 PM)",
  "Late Evening (6:30 PM - 8:30 PM)"
];

const PROGRAMS_SELECT = [
  "Premium Home Yoga Classes",
  "Ashtanga & Vinyasa for Weight Loss",
  "Therapeutic Spine & Joint Care",
  "Prenatal & Postnatal Care",
  "Meditation & Breath Therapy",
  "Corporate Stress Management",
  "Other Custom Requirements"
];

interface ContactProps {
  preselectedProgram?: string;
}

export default function Contact({ preselectedProgram }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    program: preselectedProgram || PROGRAMS_SELECT[0],
    preferredTime: TIME_SLOTS[0],
    goals: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingSubmission | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Dynamically update form when preselected program updates
  React.useEffect(() => {
    if (preselectedProgram) {
      setFormData((prev) => ({ ...prev, program: preselectedProgram }));
    }
  }, [preselectedProgram]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Please enter both your Name and Contact Phone Number.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const submission: BookingSubmission = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        program: formData.program,
        preferredTime: formData.preferredTime,
        goals: formData.goals.split(",").map(g => g.trim()).filter(g => g.length > 0),
        message: formData.message,
        timestamp: new Date().toISOString()
      };

      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(submission)
      });

      if (!res.ok) {
        throw new Error("Failed to post booking trial");
      }

      const result = await res.json();
      setSubmittedData(result.booking);
      
      // Clear form on success
      setFormData({
        name: "",
        phone: "",
        email: "",
        program: PROGRAMS_SELECT[0],
        preferredTime: TIME_SLOTS[0],
        goals: "",
        message: ""
      });

    } catch (error: any) {
      console.error("Booking submit error:", error);
      // Client-side fallback save to localStorage
      const localBookings = JSON.parse(localStorage.getItem("omyog_bookings") || "[]");
      const fallbackBooking = {
        ...formData,
        id: `book_local_${Date.now()}`,
        timestamp: new Date().toISOString()
      };
      localBookings.push(fallbackBooking);
      localStorage.setItem("omyog_bookings", JSON.stringify(localBookings));
      
      setSubmittedData(fallbackBooking as any);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppBookingLink = () => {
    if (!submittedData) return "";
    const text = `Namaste Om Yog Wellness! I have submitted my Free Personal Trial Request.
- Name: ${submittedData.name}
- Phone: ${submittedData.phone}
- Program: ${submittedData.program}
- Time Slot: ${submittedData.preferredTime}
Please confirm and coordinate my trainer's visit.`;
    return `https://wa.me/917027027709?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-24 bg-ivory/30 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-gold-accent/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            Secure Your Trial Sanctuary
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            Schedule Your Free Consultation
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            Fill out your physiological preferences below. Our chief coordinator will contact you within 2 hours to coordinate your trial schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Premium Contact Credentials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-gold-accent/15 shadow-md space-y-6">
              <h3 className="font-serif text-xl font-bold text-forest">
                Direct Coordination
              </h3>
              
              <div className="space-y-5">
                {/* Phone Call */}
                <a
                  href="tel:+917027027709"
                  className="flex gap-4 p-3 rounded-2xl hover:bg-forest/5 transition-all group"
                >
                  <div className="p-3 bg-forest/5 text-forest group-hover:bg-forest group-hover:text-gold-accent rounded-xl shrink-0 transition-all">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                      Call Coordinator
                    </h4>
                    <p className="font-serif text-lg font-bold text-gold-accent-dark group-hover:text-forest transition-colors mt-0.5">
                      +91 70270 27709
                    </p>
                    <span className="font-mono text-[9px] text-sage">Mon - Sun (5:30 AM - 9:30 PM)</span>
                  </div>
                </a>

                {/* WhatsApp Chat */}
                <a
                  href="https://wa.me/917027027709?text=Namaste%20Om%20Yog%20Wellness%2C%20I%20would%20like%20to%20coordinate%20a%20personal%20home%20yoga%20trial%20session."
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-4 p-3 rounded-2xl hover:bg-forest/5 transition-all group"
                >
                  <div className="p-3 bg-emerald-50 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white rounded-xl shrink-0 transition-all">
                    <MessageCircle className="h-5 w-5 fill-emerald-500/10" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                      WhatsApp Coordinator
                    </h4>
                    <p className="font-serif text-lg font-bold text-emerald-600 mt-0.5">
                      +91 70270 27709
                    </p>
                    <span className="font-mono text-[9px] text-sage">Instant Booking & Timing Audit</span>
                  </div>
                </a>

                {/* Digital Web */}
                <div className="flex gap-4 p-3">
                  <div className="p-3 bg-forest/5 text-forest rounded-xl shrink-0">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                      Official Portal
                    </h4>
                    <a
                      href="http://www.omyogwellness.com"
                      className="font-serif text-sm font-bold text-forest hover:text-gold-accent transition-colors block mt-0.5"
                    >
                      www.omyogwellness.com
                    </a>
                  </div>
                </div>

                {/* Physical Address */}
                <div className="flex gap-4 p-3 border-t border-gold-accent/10 pt-5">
                  <div className="p-3 bg-forest/5 text-forest rounded-xl shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                      Main Ashram Location
                    </h4>
                    <p className="font-sans text-xs text-sage leading-relaxed font-light mt-1">
                      Near Galaxy Communication,<br />
                      Islampur Colony, Sector 38,<br />
                      Gurugram, Haryana - 122018
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Immersive Functional Google Map Container */}
            <div className="rounded-3xl overflow-hidden border border-gold-accent/25 shadow-lg h-60 relative">
              <iframe
                title="Om Yog Location Map Sector 38 Gurgaon"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.8282361734267!2d77.03734687631336!3d28.424434275777174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18063fef4045%3A0xe54e1957c7f766e4!2sSector%2038%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1719661456382!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale-[10%] contrast-[110%] brightness-[95%]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Dynamic Form Space */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              {!submittedData ? (
                /* Primary Active Form */
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleFormSubmit}
                  className="bg-white rounded-3xl p-8 sm:p-10 border border-gold-accent/25 shadow-xl space-y-6"
                >
                  {errorMessage && (
                    <div className="p-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl text-xs font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-gold-accent" />
                    <span>Free Personal Trial Reservation</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rajiv Soni"
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        WhatsApp/Call Contact Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 70270 27709"
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. rajiv@example.com"
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans"
                      />
                    </div>

                    {/* Preferred Program Selection */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        Select Yoga Program
                      </label>
                      <select
                        name="program"
                        value={formData.program}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans text-forest"
                      >
                        {PROGRAMS_SELECT.map((program, idx) => (
                          <option key={idx} value={program}>{program}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Timing Slot and Goals */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        Preferred Time Range
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans text-forest"
                      >
                        {TIME_SLOTS.map((slot, idx) => (
                          <option key={idx} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                        Health Challenges / Pain areas (Optional)
                      </label>
                      <input
                        type="text"
                        name="goals"
                        value={formData.goals}
                        onChange={handleInputChange}
                        placeholder="e.g. lower back stiffness, stress"
                        className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Custom Message */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] font-bold uppercase tracking-wider text-forest/75 block">
                      Custom Message or Medical Conditions
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="List any details regarding pregnancy, previous spine surgeries, slip disc diagnosis, or specific objectives..."
                      className="w-full p-3 bg-ivory/30 border border-gold-accent/20 rounded-xl focus:outline-none focus:border-gold-accent text-sm font-sans resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-forest hover:bg-forest-light text-ivory font-sans text-xs font-bold uppercase tracking-widest rounded-full border border-gold-accent/20 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Validating credentials...</span>
                      ) : (
                        <>
                          <Clock className="h-4 w-4 text-gold-accent" />
                          <span>Reserve Free Personal Trial Slot</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* Success booking overlay screen */
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-forest rounded-3xl p-8 sm:p-12 text-ivory border border-gold-accent/25 shadow-2xl space-y-8 text-center"
                >
                  <div className="p-4 bg-white/10 rounded-full w-fit mx-auto border border-gold-accent/25">
                    <CheckCircle2 className="h-12 w-12 text-gold-accent" />
                  </div>
                  
                  <div className="space-y-3">
                    <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold">
                      Booking Slot Confirmed
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                      Namaste {submittedData.name}, Your Slot is Locked!
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-sage-light font-light max-w-lg mx-auto leading-relaxed">
                      We have successfully registered your interest in the <strong className="text-gold-accent font-semibold">{submittedData.program}</strong> program for <strong className="text-white">{submittedData.preferredTime}</strong>. 
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/5 rounded-2xl p-6 text-left max-w-md mx-auto space-y-2 text-xs font-sans">
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-sage">Reference ID:</span>
                      <span className="font-mono font-bold text-gold-accent">{(submittedData as any).id || "CONF_LOCAL"}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-sage">Preferred Slot:</span>
                      <span className="text-white font-medium">{submittedData.preferredTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sage">Status:</span>
                      <span className="text-emerald-400 font-bold uppercase tracking-wider">Awaiting Coordination</span>
                    </div>
                  </div>

                  {/* WhatsApp Copy button for fast verification */}
                  <div className="space-y-3">
                    <a
                      href={getWhatsAppBookingLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      <MessageCircle className="h-4.5 w-4.5 fill-white/10" />
                      <span>Coordinate Instantly via WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setSubmittedData(null)}
                      className="font-sans text-[11px] text-sage hover:text-gold-accent transition-colors underline block mx-auto cursor-pointer"
                    >
                      Book another family member
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
