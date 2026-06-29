import React from "react";
import { Star, Award, Home, MapPin, Users } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    {
      icon: <Star className="h-5 w-5 text-gold-accent fill-gold-accent" />,
      label: "5.0 Google Rating",
      subLabel: "134+ Stellar Reviews"
    },
    {
      icon: <Users className="h-5 w-5 text-gold-accent" />,
      label: "134+ Happy Clients",
      subLabel: "Deeply Transformed Lives"
    },
    {
      icon: <Award className="h-5 w-5 text-gold-accent" />,
      label: "Certified Yoga Therapists",
      subLabel: "Master of Yoga Sciences"
    },
    {
      icon: <Home className="h-5 w-5 text-gold-accent" />,
      label: "Personal Home Visits",
      subLabel: "No Crowds, Pure Privacy"
    },
    {
      icon: <MapPin className="h-5 w-5 text-gold-accent" />,
      label: "Serving All Gurgaon",
      subLabel: "At Your Doorstep, On Time"
    }
  ];

  return (
    <div className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl border border-gold-accent/15 px-6 py-8 md:px-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 divide-y md:divide-y-0 lg:divide-x divide-stone/30">
        {trustItems.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center text-center p-3 ${
              index > 1 ? "pt-6 md:pt-3" : ""
            } ${index % 2 === 1 ? "border-r-0 sm:border-r-none" : ""}`}
          >
            <div className="p-3 bg-forest/5 rounded-full mb-3 flex items-center justify-center">
              {item.icon}
            </div>
            <h3 className="font-sans text-sm font-bold text-forest uppercase tracking-wider">
              {item.label}
            </h3>
            <p className="font-sans text-[11px] text-sage font-medium mt-0.5">
              {item.subLabel}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
