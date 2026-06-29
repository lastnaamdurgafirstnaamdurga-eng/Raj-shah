import React from "react";
import { WHY_CHOOSE_US } from "../data";
import { Settings, Award, Clock, MapPin, Heart, TrendingUp } from "lucide-react";

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Settings": return <Settings className="h-6 w-6 text-gold-accent" />;
      case "Award": return <Award className="h-6 w-6 text-gold-accent" />;
      case "Clock": return <Clock className="h-6 w-6 text-gold-accent" />;
      case "MapPin": return <MapPin className="h-6 w-6 text-gold-accent" />;
      case "Heart": return <Heart className="h-6 w-6 text-gold-accent" />;
      case "TrendingUp": return <TrendingUp className="h-6 w-6 text-gold-accent" />;
      default: return <Award className="h-6 w-6 text-gold-accent" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-accent">
            Pristine Client Covenants
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest mt-2">
            What Sets Om Yog Apart
          </h2>
          <p className="font-sans text-sage text-sm sm:text-base mt-4 font-light">
            We operate like a custom private medical therapy office combined with a luxury wellness retreat. Zero crowds, complete transparency.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="bg-ivory/30 p-8 rounded-3xl border border-gold-accent/10 hover:border-gold-accent/35 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              <div className="p-3 bg-forest/5 rounded-2xl w-fit group-hover:bg-forest group-hover:text-ivory transition-all duration-300 mb-6">
                <span className="group-hover:text-gold-accent transition-colors">
                  {getIcon(item.icon)}
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-forest group-hover:text-gold-accent transition-colors">
                {item.title}
              </h3>
              <p className="font-sans text-xs text-sage mt-2.5 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
