import { YogaProgram, Testimonial, BenefitItem, WhyChooseUsItem, FAQItem, GalleryItem } from "./types";

export const YOGA_PROGRAMS: YogaProgram[] = [
  {
    id: "home-classes",
    title: "Premium Home Yoga Classes",
    description: "Highly customized one-on-one or private family sessions in your living room. Perfect for those who value privacy, comfort, and precise personal adjustments.",
    duration: "60 mins",
    intensity: "Moderate",
    benefits: ["100% individual posture correction", "Custom pacing based on daily energy", "No travel stress, complete comfort"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "weight-loss",
    title: "Ashtanga & Vinyasa for Weight Loss",
    description: "High-energy dynamic sequences combined with core strength builders and metabolism-boosting pranayama to burn fat and build lean muscle.",
    duration: "60 mins",
    intensity: "High",
    benefits: ["Accelerated calorie burn", "Core stabilization & toning", "Improved muscular endurance"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pain-relief",
    title: "Therapeutic Spine & Joint Care",
    description: "Specifically designed for back pain, neck stiffness, slip disc, and cervical tension. Uses alignment-focused Iyengar principles and gentle traction.",
    duration: "60 mins",
    intensity: "Gentle",
    benefits: ["Alleviate chronic lumbar strain", "Strengthen neck & shoulder stabilizers", "Improve spinal mobility and posture"],
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "prenatal",
    title: "Prenatal & Postnatal Care",
    description: "Safe, supportive, and nourishing sequences for expecting and new mothers. Focuses on pelvic strength, back relief, and labor preparation.",
    duration: "60 mins",
    intensity: "Mindful",
    benefits: ["Pelvic floor conditioning", "Stress reduction & labor breathing", "Safe diastasis recti recovery"],
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "meditation-pranayama",
    title: "Meditation & Breath Therapy",
    description: "Dive deep into traditional Himalayan pranayama, sound bowl healing, and mindfulness techniques to rewire your nervous system and dissolve stress.",
    duration: "45 mins",
    intensity: "Mindful",
    benefits: ["Regulate vagus nerve and anxiety", "Enhance mental focus & clarity", "Deep restorative sleep improvement"],
    image: "https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "corporate-yoga",
    title: "Corporate Stress Management",
    description: "Tailored office yoga, desk posture correction, and group breathing sessions for corporate leaders and teams in Gurgaon's Cyber City.",
    duration: "45 mins",
    intensity: "Moderate",
    benefits: ["Alleviate desk neck and wrist pain", "Instant mental reset & team bonding", "Boost overall productivity & energy"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
  }
];

export const BENEFITS: BenefitItem[] = [
  {
    id: "flexibility",
    title: "Enhanced Mobility",
    description: "Gradually open up locked joints, elongate tight hamstrings, and increase your natural range of motion safely without injuries.",
    icon: "Compass"
  },
  {
    id: "weight",
    title: "Toned Physique",
    description: "Combine dynamic flows with static isometric holds to burn visceral fat, build functional core strength, and sculpt muscle.",
    icon: "Flame"
  },
  {
    id: "stress",
    title: "Deep Stress Release",
    description: "Reduce cortisol levels within 15 minutes of practice. Slow down your mind and anchor yourself in absolute physical stillness.",
    icon: "Wind"
  },
  {
    id: "posture",
    title: "Postural Correction",
    description: "Counteract hours of sitting and screen use. Realign your cervical, thoracic, and lumbar vertebrae for pain-free posture.",
    icon: "ShieldCheck"
  },
  {
    id: "sleep",
    title: "Restorative Sleep",
    description: "Activate your parasympathetic nervous system, helping you transition effortlessly into deep, highly rejuvenating slow-wave sleep.",
    icon: "Moon"
  },
  {
    id: "energy",
    title: "Abundant Energy",
    description: "Boost oxygen circulation and clear toxic build-up from cells, leaving you feeling light, vibrant, and energetic all day long.",
    icon: "Sparkles"
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "custom",
    title: "100% Tailored Sessions",
    description: "No group compromises. We adapt every single pose, breathing speed, and holds exactly to your current energy and health goals.",
    icon: "Settings"
  },
  {
    id: "certified",
    title: "Highly Certified Experts",
    description: "Instructors trained in authentic Himalayan Gurukuls with certified medical yoga credentials to handle physical therapies safely.",
    icon: "Award"
  },
  {
    id: "flexible",
    title: "Your Time, Your Space",
    description: "No traffic, no missing classes. Whether it's 6:00 AM or 8:00 PM, your personal yoga sanctuary opens right in your living room.",
    icon: "Clock"
  },
  {
    id: "home",
    title: "Serving All of Gurgaon",
    description: "From DLF Phase 1-5, Golf Course Road, Sohna Road, to Sector 56 and beyond—our certified trainers visit your location.",
    icon: "MapPin"
  },
  {
    id: "meditation",
    title: "Meditation & Pranayama",
    description: "Every session includes pranayama and meditation to not just train the body, but deeply soothe the soul.",
    icon: "Heart"
  },
  {
    id: "tracking",
    title: "Monthly Progress Audits",
    description: "We record your posture improvements, weight metrics, joint angles, and breathing capacity changes every 30 days.",
    icon: "TrendingUp"
  }
];

export const GOOGLE_REVIEWS: Testimonial[] = [
  {
    id: "rev1",
    name: "Aradhana Sharma",
    role: "Tech Lead at Google",
    location: "DLF Phase 4, Gurgaon",
    rating: 5,
    text: "Om Yog Wellness completely changed my daily routine. My chronic lower back pain from sitting 10 hours a day disappeared in 3 weeks. The instructor comes on time at 6:30 AM right at my door, adjusts every pose with therapeutic care, and ends with beautiful meditation. Super professional!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    date: "2 weeks ago"
  },
  {
    id: "rev2",
    name: "Vikram Malhotra",
    role: "Business Owner",
    location: "Sohna Road, Gurgaon",
    rating: 5,
    text: "I was highly skeptical about doing yoga at home. But the level of custom attention I get from Om Yog trainers is amazing. Lost 8 kgs in 2 months of dynamic Ashtanga practice, and my high blood pressure is now fully in control. The convenience is unbeatable.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    date: "1 month ago"
  },
  {
    id: "rev3",
    name: "Dr. Meera Vasudevan",
    role: "Gynecologist",
    location: "Golf Course Road, Gurgaon",
    rating: 5,
    text: "I booked their prenatal yoga program during my second trimester. The sequences were extremely gentle, focused on hip openings and breathwork. It helped immensely with my pelvic pain and kept my anxiety low. I highly recommend them to all expecting mothers.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    date: "3 weeks ago"
  },
  {
    id: "rev4",
    name: "S. K. Gupta",
    role: "Retired Senior Citizen",
    location: "Sector 56, Gurgaon",
    rating: 5,
    text: "At 72, dynamic exercises are impossible. Om Yog sent a trainer who is specialized in geriatric yoga. We do joint loosening exercises (Sukshma Vyayama) and mild pranayama on a chair. My arthritis pain has reduced significantly, and my sleep has improved.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    date: "2 months ago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal1",
    url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    title: "Sunrise Pranayama on the Balcony",
    category: "Home Sessions"
  },
  {
    id: "gal2",
    url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    title: "One-on-One Posture Correction",
    category: "Therapeutic"
  },
  {
    id: "gal3",
    url: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=800",
    title: "Gentle Stretching in Living Room",
    category: "Home Sessions"
  },
  {
    id: "gal4",
    url: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800",
    title: "Restorative Back Extension",
    category: "Therapeutic"
  },
  {
    id: "gal5",
    url: "https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&q=80&w=800",
    title: "Deep Tibetan Sound Healing",
    category: "Meditation"
  },
  {
    id: "gal6",
    url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800",
    title: "Ashtanga Flow Sequence",
    category: "Ashtanga"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq1",
    question: "Do I need to buy any special equipment before the first class?",
    answer: "No, you do not need much. We recommend having a high-quality, non-slip yoga mat. For therapeutic classes (like back pain), our trainers can provide or suggest light props like yoga blocks, a strap, or a bolster. For your trial class, just a standard mat or comfortable carpet area in your home is perfect!"
  },
  {
    id: "faq2",
    question: "Which areas in Gurgaon do you serve for home visits?",
    answer: "We cover almost all major sectors and luxury residential colonies in Gurgaon, including DLF Phase 1, 2, 3, 4, 5, Golf Course Road, Golf Course Extension Road, Sohna Road, Nirvana Country, Sector 56, Sector 48, Sector 82, Cyber City, and nearby residential societies. Feel free to contact us with your sector to confirm!"
  },
  {
    id: "faq3",
    question: "Can we book a trial session before enrolling in a monthly plan?",
    answer: "Absolutely! We offer a dedicated personal trial session. During this session, the instructor assesses your body's flexibility, posture, and strength, and listens to your health goals (like weight loss or spine relief). This helps us craft your perfect customized plan."
  },
  {
    id: "faq4",
    question: "What are your timings? Can I change my schedule once in a while?",
    answer: "We offer highly flexible timings starting from 5:30 AM in the morning up to 8:30 PM in the evening. Since it is a personal home class, you can coordinate directly with your designated trainer to adjust the timings occasionally if you have a travel plan or urgent meeting, subject to slots availability."
  },
  {
    id: "faq5",
    question: "Can multiple family members join the same session?",
    answer: "Yes! We encourage healthy families. We offer exclusive Private Couple and Private Family Packages where up to 3 family members can practice together in the same living room, making it highly cost-effective and a beautiful shared morning routine."
  },
  {
    id: "faq6",
    question: "Are your trainers certified to handle serious medical issues like slip disc or high BP?",
    answer: "Yes, our key trainers hold Master's degrees in Yoga Science or are certified Yoga Therapists from reputed Indian institutes (like SVYASA, MDNIY, or Kaivalyadhama). They are fully trained in anatomical safety and can work hand-in-hand with your doctor's recommendations for back pain, diabetes, prenatal care, hypertension, and arthritis."
  }
];
