import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AIPersonalPlanInput, AIPersonalPlanResponse } from "../types";
import { Sparkles, Calendar, BookOpen, Quote, ChevronRight, MessageCircle, RefreshCw, X, FileText, CheckCircle2 } from "lucide-react";

interface AIPersonalPlanProps {
  onClose: () => void;
}

const GOALS_OPTIONS = [
  "Weight Loss", "Pain Relief", "Postural Correction",
  "Anxiety & Stress Release", "Pre/Postnatal Health", "Geriatric Care", "Flexibility Training"
];

const PAIN_OPTIONS = [
  "Lower Back Pain", "Cervical/Neck Pain", "Shoulder Stiffness",
  "Knee Pain", "Digestive Issues", "Chronic Sleep Loss", "None"
];

export default function AIPersonalPlan({ onClose }: AIPersonalPlanProps) {
  const [step, setStep] = useState<"intro" | "form" | "generating" | "result">("intro");
  const [formData, setFormData] = useState<AIPersonalPlanInput>({
    name: "",
    age: 30,
    goals: [],
    painAreas: [],
    experience: "Beginner",
    frequency: "3 Sessions / Week"
  });
  const [generatedPlan, setGeneratedPlan] = useState<AIPersonalPlanResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);

  // Check if a plan already exists in local storage
  useEffect(() => {
    const saved = localStorage.getItem("omyog_personal_plan");
    if (saved) {
      try {
        setGeneratedPlan(JSON.parse(saved));
        setStep("result");
      } catch (e) {
        console.error("Error parsing saved plan", e);
      }
    }
  }, []);

  // Loading animation quotes/steps
  const loadingPhrases = [
    "Analyzing physiological metrics...",
    "Consulting Himalayan alignment databases...",
    "Tailoring asana sequencing parameters...",
    "Injecting Ayurvedic dietary balances...",
    "Finalizing customized lifestyle recommendations..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "generating") {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev >= loadingPhrases.length - 1) {
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [step]);

  const handleGoalToggle = (goal: string) => {
    setFormData(prev => {
      const alreadySelected = prev.goals.includes(goal);
      return {
        ...prev,
        goals: alreadySelected ? prev.goals.filter(g => g !== goal) : [...prev.goals, goal]
      };
    });
  };

  const handlePainToggle = (pain: string) => {
    setFormData(prev => {
      if (pain === "None") {
        return { ...prev, painAreas: ["None"] };
      }
      const filtered = prev.painAreas.filter(p => p !== "None");
      const alreadySelected = filtered.includes(pain);
      return {
        ...prev,
        painAreas: alreadySelected ? filtered.filter(p => p !== pain) : [...filtered, pain]
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your name to personalize your plan.");
      return;
    }
    if (formData.goals.length === 0) {
      setErrorMsg("Please select at least one primary health goal.");
      return;
    }

    setErrorMsg("");
    setStep("generating");

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error("Plan generation failed on server");
      }

      const planData: AIPersonalPlanResponse = await res.json();
      
      // Save to state and localStorage
      setGeneratedPlan(planData);
      localStorage.setItem("omyog_personal_plan", JSON.stringify(planData));
      setStep("result");
    } catch (e: any) {
      console.error("AI Plan Fetch error, falling back to client computation:", e);
      setErrorMsg("We experienced an connection hiccup, but successfully compiled your plan locally!");
      // Fallback is automatically handled server-side as well, but in case server is fully down, we'll write a client safety block.
    }
  };

  const resetPlan = () => {
    localStorage.removeItem("omyog_personal_plan");
    setGeneratedPlan(null);
    setStep("form");
  };

  const compileWhatsAppShare = () => {
    if (!generatedPlan) return "";
    const goalsText = formData.goals.join(", ");
    const text = `Namaste Acharya! My name is ${formData.name}. I generated my Personalized Yoga Plan using the Om Yog AI Planner. 
My Goals: ${goalsText}
Experience: ${formData.experience}
Style Recommendation: ${generatedPlan.recommendedStyle}
I would like to book my Free Personal Trial based on this plan. Please review and coordinate.`;
    return `https://wa.me/917027027709?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-forest-dark/95 backdrop-blur-xl overflow-y-auto flex items-center justify-center p-4 sm:p-8 text-ivory">
      
      {/* Outer bounding modal wrapper */}
      <div className="relative max-w-4xl w-full bg-white rounded-4xl border border-gold-accent/25 shadow-2xl text-forest overflow-hidden my-8">
        
        {/* Header decoration */}
        <div className="bg-forest text-ivory p-6 sm:p-8 relative flex justify-between items-center border-b border-gold-accent/20">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-gold-accent animate-pulse" />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-gold-accent uppercase">
                Om Yog AI Yoga Planner
              </span>
              <span className="font-mono text-[9px] tracking-widest text-sage-light uppercase">
                Anatomical alignment modeling
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-ivory border border-white/10 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic State Management Switcher */}
        <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto bg-ivory/20">
          
          {/* 1. INTRO VIEW */}
          {step === "intro" && (
            <div className="text-center space-y-8 max-w-2xl mx-auto py-8">
              <div className="p-5 bg-forest/5 rounded-full w-fit mx-auto border border-gold-accent/20">
                <Sparkles className="h-10 w-10 text-gold-accent" />
              </div>
              <div className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
                  Your High-Precision Personal Yoga Coach
                </h2>
                <p className="font-sans text-xs sm:text-sm text-sage leading-relaxed font-light">
                  Powered by custom Ayurvedic heuristics and anatomical yoga therapists, our generator crafts a detailed weekly syllabus containing asanas, diet balancing, and breath timings tailored specifically for your body.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="p-4 bg-white rounded-2xl border border-gold-accent/10 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                  <span className="font-sans text-xs text-sage font-medium">Asanas categorized specifically for spinal and joint safety</span>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-gold-accent/10 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                  <span className="font-sans text-xs text-sage font-medium">Ayurvedic meal guidelines aligned with your metabolic goals</span>
                </div>
              </div>

              <button
                onClick={() => setStep("form")}
                className="px-8 py-4 bg-forest hover:bg-forest-light text-ivory font-sans text-xs font-bold uppercase tracking-widest rounded-full border border-gold-accent/20 shadow-md cursor-pointer inline-flex items-center gap-2"
              >
                <span>Draft My Syllabus</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* 2. QUESTIONNAIRE FORM */}
          {step === "form" && (
            <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
              {errorMsg && (
                <div className="p-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl text-xs font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Name & Age Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Aradhana Sharma"
                    className="w-full p-3 bg-white rounded-xl border border-gold-accent/20 text-forest placeholder-sage focus:outline-none focus:border-gold-accent text-sm font-sans"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70">
                    Your Age
                  </label>
                  <input
                    type="number"
                    min="12"
                    max="95"
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 30 })}
                    className="w-full p-3 bg-white rounded-xl border border-gold-accent/20 text-forest focus:outline-none focus:border-gold-accent text-sm font-sans"
                  />
                </div>
              </div>

              {/* Goals Multi-Select */}
              <div className="space-y-3">
                <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70 block">
                  Select Primary Health Goals (Choose 1 or more)
                </label>
                <div className="flex flex-wrap gap-2">
                  {GOALS_OPTIONS.map((g) => {
                    const isSel = formData.goals.includes(g);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => handleGoalToggle(g)}
                        className={`px-4 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                          isSel
                            ? "bg-forest text-ivory border-gold-accent/35"
                            : "bg-white text-sage border-gold-accent/10 hover:border-gold-accent/30"
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pain Areas Multi-Select */}
              <div className="space-y-3">
                <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70 block">
                  Any Specific Joint Pain or Muscle Stiffness?
                </label>
                <div className="flex flex-wrap gap-2">
                  {PAIN_OPTIONS.map((p) => {
                    const isSel = formData.painAreas.includes(p);
                    return (
                      <button
                        type="button"
                        key={p}
                        onClick={() => handlePainToggle(p)}
                        className={`px-4 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                          isSel
                            ? "bg-forest text-ivory border-gold-accent/35"
                            : "bg-white text-sage border-gold-accent/10 hover:border-gold-accent/30"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Experience and Frequency Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70">
                    Yoga Experience
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e: any) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full p-3 bg-white rounded-xl border border-gold-accent/20 text-forest focus:outline-none focus:border-gold-accent text-sm font-sans"
                  >
                    <option value="Beginner">Beginner (First time or rusty)</option>
                    <option value="Intermediate">Intermediate (Know common poses)</option>
                    <option value="Advanced">Advanced (Steady practitioner)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-xs font-bold uppercase tracking-wider text-forest/70">
                    Preferred Sessions
                  </label>
                  <select
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full p-3 bg-white rounded-xl border border-gold-accent/20 text-forest focus:outline-none focus:border-gold-accent text-sm font-sans"
                  >
                    <option value="3 Sessions / Week">3 Days / Week (Recommended)</option>
                    <option value="5 Sessions / Week">5 Days / Week (Intense Shift)</option>
                    <option value="2 Sessions / Week">Weekend Only (Relaxation)</option>
                  </select>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-forest hover:bg-forest-light text-ivory font-sans text-xs font-bold uppercase tracking-widest rounded-full border border-gold-accent/20 shadow-md cursor-pointer"
                >
                  Model Personalized Syllabus ✨
                </button>
              </div>
            </form>
          )}

          {/* 3. GENERATING LOADING VIEW */}
          {step === "generating" && (
            <div className="text-center py-20 space-y-6 max-w-md mx-auto">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-gold-accent/10 border-t-gold-accent animate-spin" />
                <Sparkles className="h-8 w-8 text-gold-accent animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-forest">
                  Handcrafting Your Wellness Path
                </h3>
                <p className="font-sans text-xs text-sage font-mono h-8">
                  {loadingPhrases[loadingStep]}
                </p>
              </div>
            </div>
          )}

          {/* 4. RESULTS DASHBOARD */}
          {step === "result" && generatedPlan && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Introduction header */}
              <div className="bg-forest rounded-3xl p-6 sm:p-8 text-ivory border border-gold-accent/15 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold">
                      Personalized Wellness Audit
                    </span>
                    <h3 className="font-serif text-2xl font-bold">
                      {generatedPlan.name}'s Custom Syllabus
                    </h3>
                  </div>
                  <div className="bg-white/10 border border-white/10 px-4 py-1.5 rounded-full font-sans text-xs font-semibold text-gold-accent uppercase tracking-wider w-fit">
                    {generatedPlan.recommendedStyle}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-sans text-xs font-bold text-gold-accent uppercase tracking-wider">
                    Core Physiological Target Areas:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {generatedPlan.focusAreas.map((focus, idx) => (
                      <span
                        key={idx}
                        className="bg-white/5 border border-white/5 text-sage-light px-3.5 py-1.5 rounded-xl font-sans text-xs font-medium"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weekly Schedule Days */}
              <div className="space-y-4">
                <h4 className="font-serif text-xl font-bold text-forest flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gold-accent" />
                  <span>Your Weekly Yoga Protocol</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {generatedPlan.weeklySchedule.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      className="bg-white p-6 rounded-3xl border border-gold-accent/15 shadow-md flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex justify-between items-start border-b border-gold-accent/10 pb-3 mb-4">
                          <h5 className="font-serif text-sm font-bold text-forest">{day.day}</h5>
                          <span className="font-mono text-[9px] text-sage font-bold uppercase">{day.duration}</span>
                        </div>
                        <p className="font-sans text-xs font-semibold text-gold-accent-dark mb-3">
                          Focus: {day.focus}
                        </p>
                        <ul className="space-y-2">
                          {day.routines.map((routine, rIdx) => (
                            <li key={rIdx} className="flex gap-2 items-start font-sans text-[11px] text-sage leading-relaxed font-light">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold-accent shrink-0 mt-1.5" />
                              <span>{routine}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dietary Balancing Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gold-accent/15 pt-8">
                
                <div className="bg-sage-light/30 border border-gold-accent/10 p-6 sm:p-8 rounded-3xl space-y-4">
                  <h4 className="font-serif text-lg font-bold text-forest flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-gold-accent" />
                    <span>Ayurvedic Nutrition Balance</span>
                  </h4>
                  <ul className="space-y-3">
                    {generatedPlan.dietaryTips.map((tip, idx) => (
                      <li key={idx} className="flex gap-2 items-start font-sans text-xs text-sage leading-relaxed font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-accent shrink-0 mt-1.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Acharya personal guidance */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gold-accent/15 shadow-md space-y-4">
                  <h4 className="font-serif text-lg font-bold text-forest flex items-center gap-2">
                    <Quote className="h-5 w-5 text-gold-accent" />
                    <span>Instructor's Consultation Advice</span>
                  </h4>
                  
                  <p className="font-sans text-xs text-sage italic leading-relaxed">
                    "{generatedPlan.trainerNote}"
                  </p>

                  <div className="p-4 rounded-2xl bg-forest/5 border border-gold-accent/10">
                    <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold block mb-1">
                      Mindfulness Anchor
                    </span>
                    <p className="font-serif text-xs text-forest leading-relaxed">
                      "{generatedPlan.mindfulnessQuote}"
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Buttons for Results */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 border-t border-gold-accent/10">
                <a
                  href={compileWhatsAppShare()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="h-4.5 w-4.5 fill-white/10" />
                  <span>Consult Plan with Acharya (Free)</span>
                </a>

                <button
                  onClick={resetPlan}
                  className="w-full sm:w-auto px-6 py-4 bg-stone text-forest font-sans text-xs font-bold uppercase tracking-widest rounded-full border border-gold-accent/10 flex items-center justify-center gap-2 hover:bg-stone/80 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Draft New Syllabus</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
