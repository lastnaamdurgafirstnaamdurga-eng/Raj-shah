import React from "react";
import { motion } from "motion/react";
import { Sparkles, Award, Compass, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-ivory/50 relative overflow-hidden">
      {/* Decorative gradient element */}
      <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-gold-accent/5 filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Elegant Image Column with Premium borders and storytelling */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl border border-gold-accent/10"
            >
              {/* Background frame */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent z-10" />
              <img
                src="/src/assets/images/yoga_instructor_1782730003836.jpg"
                alt="Om Yog Certified Personal Yoga Trainer Gurgaon"
                className="w-full h-full object-cover object-center filter brightness-102 contrast-[98%]"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Caption overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20 text-ivory">
                <span className="font-mono text-[9px] tracking-widest text-gold-accent uppercase font-bold">
                  Certified Chief Trainer
                </span>
                <h4 className="font-serif text-lg font-bold">Acharya Priyanka Soni</h4>
                <p className="font-sans text-[11px] text-sage-light font-light">
                  M.A. in Yoga Science, 500+ Hrs RYT Therapist
                </p>
              </div>
            </motion.div>

            {/* Decorative Gold Frame Offset */}
            <div className="absolute -top-4 -left-4 w-1/2 h-1/2 rounded-tl-2xl border-t-2 border-l-2 border-gold-accent/25 pointer-events-none -z-10" />
            <div className="absolute -bottom-4 -right-4 w-1/2 h-1/2 rounded-br-2xl border-b-2 border-r-2 border-gold-accent/25 pointer-events-none -z-10" />
          </div>

          {/* Premium Storytelling Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent flex items-center space-x-1.5">
              <span>Establishing Authentic Harmony</span>
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest leading-tight">
              Reclaim Your Wellness, One Breath At A Time.
            </h2>

            <div className="space-y-4 font-sans text-sm sm:text-base text-sage font-light leading-relaxed">
              <p>
                At <strong className="text-forest font-semibold">Om Yog Wellness</strong>, we believe yoga is not an exercise routine, but a personalized pathway to therapeutic healing and vital longevity. We don't ask you to adapt to rigid, public routines; instead, we hand-craft the yoga practice to mirror your anatomical and emotional state.
              </p>
              <p>
                Founded in Gurgaon with a mission to bring true, authentic, lineage-based Himalayan yoga into the modern urban household, we deliver physical rehabilitation, weight management, prenatal care, and deep stress release right inside your comfortable living space.
              </p>
              <p>
                Each session is designed with medical precision and spiritual depth, ensuring correct alignment, joint lubrication, metabolic optimization, and profound mental peace without any traveling hassle or performance pressure.
              </p>
            </div>

            {/* Mini Trust Cards inside about */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 bg-white rounded-2xl border border-gold-accent/10 hover:border-gold-accent/30 transition-all duration-300">
                <Award className="h-5 w-5 text-gold-accent mb-2" />
                <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                  Lineage Teaching
                </h4>
                <p className="font-sans text-[11px] text-sage mt-1">
                  Traditional Himalayan techniques paired with modern biomechanics.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gold-accent/10 hover:border-gold-accent/30 transition-all duration-300">
                <Compass className="h-5 w-5 text-gold-accent mb-2" />
                <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                  Anatomical Alignment
                </h4>
                <p className="font-sans text-[11px] text-sage mt-1">
                  100% focused hands-on corrections for safe spinal safety.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gold-accent/10 hover:border-gold-accent/30 transition-all duration-300">
                <ShieldCheck className="h-5 w-5 text-gold-accent mb-2" />
                <h4 className="font-sans text-xs font-bold text-forest uppercase tracking-wider">
                  Therapeutic Audits
                </h4>
                <p className="font-sans text-[11px] text-sage mt-1">
                  Continuous medical and postural tracking to monitor physical healing.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
