/**
 * Types and interfaces for Om Yog Wellness premium website
 */

export interface YogaProgram {
  id: string;
  title: string;
  description: string;
  duration: string;
  intensity: 'Gentle' | 'Moderate' | 'High' | 'Mindful';
  benefits: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  date: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface BookingSubmission {
  name: string;
  phone: string;
  email: string;
  program: string;
  preferredTime: string;
  goals: string[];
  message?: string;
  timestamp: string;
}

export interface AIPersonalPlanInput {
  name: string;
  age: number;
  goals: string[];
  painAreas: string[];
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  frequency: string;
}

export interface AIPersonalPlanResponse {
  name: string;
  recommendedStyle: string;
  focusAreas: string[];
  weeklySchedule: {
    day: string;
    focus: string;
    duration: string;
    routines: string[];
  }[];
  dietaryTips: string[];
  mindfulnessQuote: string;
  trainerNote: string;
}
