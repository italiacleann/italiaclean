import {
  Home, Briefcase, Users, Building2, Key, Heart,
  Flame, Droplets, Layers, Eye, Zap, Waves, Sun, Wind,
  Clock, Shield, Leaf, Award, Star, ThumbsUp, Sparkles,
  CheckCircle, Recycle, BarChart3, TreePine,
} from "lucide-react";

// ── Type definitions ──────────────────────────────────────────────────────────

export interface ServiceIncludedCategory {
  title: string;
  icon: any;
  items: string[];
}

export interface ServiceAudienceItem {
  icon: any;
  label: string;
  description: string;
}

export interface ServiceBenefit {
  icon: any;
  title: string;
  description: string;
}

export interface ServicePricingPlan {
  name: string;
  description: string;
  features: string[];
  popular?: boolean;
  startingFrom?: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServicePageConfig {
  seo: {
    title: string;
    description: string;
    canonical: string;
    /** Optional override. If omitted, the template auto-builds the
        Service + FAQPage + LocalBusiness + BreadcrumbList bundle. */
    schema?: object | object[];
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    image?: string;
    imageAlt?: string;
  };
  overview: {
    heading: string;
    text: string;
    highlights: string[];
    image?: string;
    imageAlt?: string;
  };
  included: ServiceIncludedCategory[];
  audience: ServiceAudienceItem[];
  benefits: ServiceBenefit[];
  pricing: ServicePricingPlan[];
  faqs: ServiceFAQ[];
  cta: {
    heading: string;
    subtext: string;
  };
}

// ── 1. Residential Cleaning ───────────────────────────────────────────────────

export const residentialConfig: ServicePageConfig = {
  seo: {
    title: "Residential Cleaning Services Italy | Italia Clean",
    description: "Expert home cleaning across Italy. Eco-friendly products, vetted cleaners, 100% satisfaction guarantee. Book online or call 03148932631.",
    canonical: "https://www.freshpluscleaning.com.au/services/residential",
  },
  hero: {
    badge: "Trusted Since 2012",
    heading: "Professional Residential Cleaning Services in Italy",
    subheading: "Spotless homes, safe products, happy families.",
    image: "/services/residential.jpg",
    imageAlt: "Spotless modern Italian living room cleaned by Italia Clean residential cleaners",
  },
  overview: {
    heading: "A Cleaner Home, A Healthier Life",
    text: "We deliver complete residential cleaning for homes across Italy. Whether you need a regular weekly clean or a one-time deep clean, our team treats your home like their own. We prioritize non-toxic methods, ensuring your floors and surfaces are safe for infants, children, and pets.",
    highlights: [
      "Regular weekly or fortnightly scheduled cleaning",
      "Eco-friendly, child & pet-safe products throughout",
      "Consistent team who knows your home inside out",
    ],
    image: "/new/overview_residential_cleaning.png",
    imageAlt: "Professional Italia Clean team performing thorough residential cleaning in an Italian home",
  },
  included: [
    {
      title: "Kitchen",
      icon: Flame,
      items: ["Benchtops & stovetop", "Appliance exteriors", "Sink & taps", "Cabinet fronts", "Floor mopping"],
    },
    {
      title: "Bathrooms",
      icon: Droplets,
      items: ["Toilet sanitization", "Shower & bathtub", "Vanity & mirrors", "Tiles & grout", "Floor & exhaust fan"],
    },
    {
      title: "Living Areas",
      icon: Home,
      items: ["Dusting all surfaces", "Vacuuming & mopping", "Skirting boards", "Light switches", "Window sills"],
    },
    {
      title: "Bedrooms",
      icon: Layers,
      items: ["Dusting furniture", "Vacuuming carpets", "Wardrobe exteriors", "Mirrors cleaned", "Cobweb removal"],
    },
  ],
  audience: [
    { icon: Users, label: "Busy Families", description: "Let us handle the cleaning so you can spend more time with those who matter most." },
    { icon: Briefcase, label: "Working Professionals", description: "Come home to a spotless space every day without lifting a finger." },
    { icon: Heart, label: "Elderly Residents", description: "Safe, reliable cleaning for seniors who want a pristine home with minimum effort." },
    { icon: Key, label: "Airbnb Hosts", description: "Impress every guest with a hotel-standard clean between bookings." },
  ],
  benefits: [
    { icon: Clock, title: "Save Hours Every Week", description: "Reclaim your weekends and free time while we keep your home spotless." },
    { icon: Leaf, title: "Healthier Environment", description: "Eco-friendly products free from harsh chemicals — safe for every member of the family." },
    { icon: Shield, title: "Fully Insured & Vetted", description: "Every cleaner is police-checked, insured, and professionally trained." },
    { icon: Award, title: "Guaranteed Results", description: "100% satisfaction guarantee — if it's not perfect, we'll return and fix it for free." },
  ],
  pricing: [
    {
      name: "One-Time Clean",
      description: "Perfect for special occasions or a fresh start",
      features: ["Complete home clean", "All rooms & areas", "Eco-friendly products", "Satisfaction guarantee"],
    },
    {
      name: "Weekly Service",
      description: "Your home always guest-ready",
      popular: true,
      features: ["Weekly scheduled visits", "Consistent cleaning team", "Priority booking", "15% loyalty discount"],
    },
    {
      name: "Fortnightly",
      description: "Perfect balance of cleanliness & value",
      features: ["Every two weeks", "Deep clean focus", "Flexible rescheduling", "10% discount"],
    },
  ],
  faqs: [
    { question: "Do I need to provide cleaning supplies?", answer: "No — our team arrives fully equipped with professional-grade, eco-friendly products and all the equipment needed. You don't need to provide a thing." },
    { question: "Do I need to be home during the clean?", answer: "Not at all. Many clients provide a key or access code. Our fully vetted, insured team will take care of everything and lock up securely when finished." },
    { question: "How long does a residential clean take?", answer: "A standard 3-bedroom home typically takes 2–3 hours for a regular clean, and 4–5 hours for an initial deep clean. Timing varies by property size and condition." },
    { question: "Can I customise what gets cleaned?", answer: "Absolutely. We're happy to focus on specific areas or skip certain rooms. Just let us know your preferences when booking and we'll tailor the service." },
    { question: "What if I'm not happy with the result?", answer: "We offer a 100% satisfaction guarantee. If you're not completely happy, contact us within 24 hours and we'll return to re-clean any areas at no extra charge." },
    { question: "How do I get a price?", answer: "Use our online instant quote calculator for a fixed price in under 60 seconds, or call us on 03148932631 for a custom quote." },
  ],
  cta: {
    heading: "Ready for a Spotlessly Clean Home?",
    subtext: "Join 1,500+ Italian families who trust Italia Clean. Get your instant fixed price in 60 seconds.",
  },
};

// ── 2. End of Lease Cleaning ──────────────────────────────────────────────────

export const endOfLeaseConfig: ServicePageConfig = {
  seo: {
    title: "Bond Back Cleaning Italy | End of Lease | Italia Clean",
    description: "Bond cleaning across Italy. 100% bond back guarantee, real estate-ready checklists, same-day availability. Fixed price in 60 seconds.",
    canonical: "https://www.freshpluscleaning.com.au/services/end-of-lease",
  },
  hero: {
    badge: "100% Bond Back Guarantee",
    heading: "End of Lease Cleaning Across Italy",
    subheading: "Get your bond back — guaranteed, or we re-clean free.",
    image: "/services/end-of-lease.jpg",
    imageAlt: "Pristine empty apartment ready for final inspection after end of lease cleaning by Italia Clean",
  },
  overview: {
    heading: "Move Out Stress-Free with a Guaranteed Bond Return",
    text: "Our professional end of lease cleaning covers every detail required by real estate agents and property managers across Italy. With our 100% bond back guarantee, you can move out stress-free knowing your property will pass the most rigorous inspection. We provide a professional tax invoice as proof of service.",
    highlights: [
      "Follows the exact real estate agent inspection checklist",
      "100% bond back guarantee — re-clean free if needed",
      "Same-day and urgent bookings available 7 days a week",
    ],
    image: "/services/end-of-lease.jpg",
    imageAlt: "Clean sparkling kitchen and bathroom after professional bond clean by Italia Clean Italy",
  },
  included: [
    {
      title: "Kitchen",
      icon: Flame,
      items: ["Oven & stovetop deep clean", "Rangehood & filters", "Cupboards inside & out", "Benchtops & sink", "Appliance exteriors"],
    },
    {
      title: "Bathrooms",
      icon: Droplets,
      items: ["Shower screen & recess", "Toilet sanitization", "Tiles & grout", "Vanity & mirrors", "Exhaust fan & floor"],
    },
    {
      title: "All Rooms",
      icon: Home,
      items: ["Walls & skirting boards", "Wardrobes inside & out", "Light fittings & switches", "Window tracks & sills", "Cobweb removal throughout"],
    },
    {
      title: "Extras Available",
      icon: Sparkles,
      items: ["Carpet steam cleaning", "Window exterior cleaning", "Garage & laundry", "Outdoor areas", "Balcony cleaning"],
    },
  ],
  audience: [
    { icon: Key, label: "Renters Moving Out", description: "Ensure you get your full bond back with a clean that meets every inspection requirement." },
    { icon: Building2, label: "Property Managers", description: "Reliable, professional bond cleans that meet real estate standards every time." },
    { icon: Home, label: "Landlords", description: "Have your property rental-ready and sparkling for the next tenants." },
    { icon: Briefcase, label: "Busy Professionals", description: "No time to clean? We handle everything so you can focus on your move." },
  ],
  benefits: [
    { icon: Shield, title: "Bond Back Guarantee", description: "100% bond return guaranteed. If the agent raises an issue, we re-clean those areas completely free." },
    { icon: CheckCircle, title: "Real Estate Checklist", description: "Our service follows the exact checklist property managers use — nothing gets missed." },
    { icon: Clock, title: "Same-Day Availability", description: "Urgent move-out? We can often accommodate same-day bookings across Italy." },
    { icon: Award, title: "Specialist Bond Cleaners", description: "Our team specialises in end of lease cleans and knows exactly what agents look for." },
  ],
  pricing: [
    {
      name: "Studio / 1BR",
      description: "Apartments and studios",
      features: ["Kitchen deep clean", "Bathroom sanitization", "Living areas", "Interior windows", "4–6 hour service"],
    },
    {
      name: "2–3 Bedroom",
      description: "Family homes & townhouses",
      popular: true,
      features: ["All rooms deep cleaned", "Multiple bathrooms", "Oven & appliances", "Carpet steam clean add-on", "6–8 hour service"],
    },
    {
      name: "3BR+ House",
      description: "Large homes & multi-level",
      features: ["Whole house cleaning", "Garage & laundry", "Outdoor areas", "Full window clean", "8–10 hour service"],
    },
  ],
  faqs: [
    { question: "What does the bond back guarantee mean?", answer: "If your property manager or real estate agent raises any cleaning-related issues after our service, we return and re-clean those specific areas completely free of charge — no arguments, no extra cost." },
    { question: "Do you follow the real estate inspection checklist?", answer: "Yes. Our cleaning checklist is built around the standard requirements used by property managers across Italy, ensuring nothing is overlooked." },
    { question: "Can you do carpet steam cleaning as part of the bond clean?", answer: "Yes. Carpet steam cleaning is available as an add-on to your end of lease clean. We recommend combining both services for the best bond return result." },
    { question: "How much notice do you need?", answer: "Ideally 24–48 hours, but we do our best to accommodate urgent same-day bookings. Call us directly on 03148932631 for urgent requests." },
    { question: "Do you provide a receipt for my property manager?", answer: "Yes. We provide a professional tax invoice that can be submitted to your property manager or real estate agent as proof of professional cleaning." },
    { question: "How long will the clean take?", answer: "Most jobs take 4–10 hours depending on property size and condition. Our team works efficiently to get you your keys back on time." },
  ],
  cta: {
    heading: "Move Out with Confidence — Bond Guaranteed.",
    subtext: "Professional end of lease cleaning across Italy. Fixed price, 100% bond back guarantee.",
  },
};

// ── 3. Carpet Cleaning ────────────────────────────────────────────────────────

export const carpetConfig: ServicePageConfig = {
  seo: {
    title: "Expert Carpet Cleaning Italy | Steam & Stain Removal",
    description: "Expert carpet steam cleaning across Italy. Deep extraction, stain removal, allergen elimination. Eco-friendly and fast drying. Book online today.",
    canonical: "https://www.freshpluscleaning.com.au/services/carpet",
  },
  hero: {
    badge: "Advanced Steam Cleaning",
    heading: "Professional Carpet Cleaning Across Italy",
    subheading: "Deep clean, stain removal & allergen elimination.",
    image: "/services/carpet.jpg",
    imageAlt: "Freshly steam-cleaned plush carpet in a bright Italian home by Italia Clean carpet cleaners",
  },
  overview: {
    heading: "Restore Your Carpets to Like-New Condition",
    text: "Our professional carpet cleaning service uses state-of-the-art hot water extraction equipment and eco-friendly solutions to restore your carpets to like-new condition. From stubborn stains to embedded allergens, we deep-clean every fibre to ensure a healthy, pristine environment for your family or office.",
    highlights: [
      "Hot water extraction penetrates deep into carpet fibres",
      "Advanced stain removal for wine, coffee, pet accidents and more",
      "Fast-dry technology — walk on your carpets within hours",
    ],
    image: "/services/carpet.jpg",
    imageAlt: "Before and after carpet steam cleaning — stain-free results by Italia Clean in Italy",
  },
  included: [
    {
      title: "Steam Cleaning",
      icon: Droplets,
      items: ["Hot water extraction", "Deep fibre penetration", "Bacteria & allergen removal", "Pre-treatment spray", "Deodorizing treatment"],
    },
    {
      title: "Stain Removal",
      icon: Sparkles,
      items: ["Wine & coffee stains", "Pet accident treatment", "Oil & grease marks", "Food stains", "Surface-safe specialist agents"],
    },
    {
      title: "Dry Cleaning",
      icon: Wind,
      items: ["Low-moisture method", "Safe for delicate carpets", "Quick turnaround", "No shrinkage risk", "Ideal for sensitive fibres"],
    },
    {
      title: "Protection & Finish",
      icon: Shield,
      items: ["Carpet grooming", "High-velocity drying", "Scotchgard protection (add-on)", "Odour elimination", "Final inspection"],
    },
  ],
  audience: [
    { icon: Users, label: "Families with Pets", description: "Eliminate odours, bacteria, and stains left by your furry family members." },
    { icon: Heart, label: "Allergy Sufferers", description: "Remove embedded allergens, dust mites, and bacteria for a healthier home." },
    { icon: Key, label: "Tenants Moving Out", description: "Combine carpet steam cleaning with your bond clean for maximum bond return." },
    { icon: Briefcase, label: "Office & Commercial", description: "High-traffic commercial carpets cleaned after hours with minimal disruption." },
  ],
  benefits: [
    { icon: Sparkles, title: "Like-New Results", description: "Our deep extraction method restores colour and texture — carpets look and feel brand new." },
    { icon: Leaf, title: "Eco-Friendly Solutions", description: "Non-toxic formulas safe for children, pets, and the environment with zero harsh residue." },
    { icon: Clock, title: "Fast Drying", description: "High-velocity air movers and advanced suction for significantly faster drying times." },
    { icon: Award, title: "100% Guaranteed", description: "Not happy with the result? We return and re-clean at no extra charge." },
  ],
  pricing: [
    {
      name: "Single Room",
      description: "Refresh one area of your home",
      features: ["Deep steam cleaning", "Stain treatment", "Deodorizing", "Quick-dry service", "1–2 hour service"],
    },
    {
      name: "Whole Home",
      description: "Complete carpet cleaning solution",
      popular: true,
      features: ["All carpeted areas", "Pre-treatment included", "Odour elimination", "Furniture moving", "3–5 hour service"],
    },
    {
      name: "Commercial",
      description: "Business and office spaces",
      features: ["After-hours available", "High-traffic treatment", "Quick-dry technology", "Minimal disruption", "Custom scheduling"],
    },
  ],
  faqs: [
    { question: "How long does carpet cleaning take to dry?", answer: "With our high-velocity drying equipment, most carpets are dry within 2–4 hours. We recommend keeping windows open and walking on carpets with clean socks immediately after." },
    { question: "Can you remove old or set-in stains?", answer: "We treat most stains successfully, including wine, coffee, ink, and pet accidents. Results depend on the stain type, age, and carpet fibre — we'll advise on the expected outcome before we begin." },
    { question: "Is steam cleaning safe for all carpet types?", answer: "Hot water extraction is safe for the majority of carpets. For delicate wool or natural fibre carpets, we use a low-moisture dry cleaning method instead. We assess your carpet before selecting the right method." },
    { question: "Should I vacuum before the carpet cleaners arrive?", answer: "It helps, but it's not required. Our team will pre-vacuum high-traffic areas as part of the service before applying the cleaning treatment." },
    { question: "How often should I get my carpets professionally cleaned?", answer: "For homes, we recommend every 12–18 months. Homes with pets, children, or allergy sufferers benefit from cleaning every 6–12 months. Commercial spaces should be cleaned every 6–12 months depending on foot traffic." },
  ],
  cta: {
    heading: "Give Your Carpets the Deep Clean They Deserve",
    subtext: "Professional carpet steam cleaning across Italy. Eco-friendly, fast-drying, 100% satisfaction guaranteed.",
  },
};

// ── 4. Deep Cleaning ──────────────────────────────────────────────────────────

export const deepCleaningConfig: ServicePageConfig = {
  seo: {
    title: "Expert Deep Cleaning Services in Italy | Italia Clean",
    description: "Thorough deep cleaning for homes and businesses across Italy. Ideal for spring cleaning, post-renovation or pre-move. Eco-friendly, guaranteed results.",
    canonical: "https://www.freshpluscleaning.com.au/services/deep-cleaning",
  },
  hero: {
    badge: "Top-to-Bottom Deep Clean",
    heading: "Professional Deep Cleaning Services Across Italy",
    subheading: "Every corner, every surface — nothing missed.",
    image: "/Landing/v1.jpeg",
    imageAlt: "Gleaming luxury kitchen after a top-to-bottom deep clean by Italia Clean professionals in Italy",
  },
  overview: {
    heading: "A Complete Reset for Your Home or Business",
    text: "Our deep cleaning service goes far beyond a regular clean. We tackle every hidden corner, surface, and fixture that accumulates grime over time — perfect for spring cleaning, post-renovation, pre-move preparation, or simply giving your space a thorough reset. Our team uses commercial-grade equipment and eco-friendly solutions for outstanding results.",
    highlights: [
      "Top-to-bottom clean including areas typically missed in regular cleans",
      "Perfect for spring cleaning, post-renovation and pre-move preparation",
      "Commercial-grade equipment and eco-friendly products throughout",
    ],
    image: "/new/overview_deep_cleaning.png",
    imageAlt: "Inside of spotless oven and kitchen cleaned during a professional deep clean in an Italian home",
  },
  included: [
    {
      title: "Kitchen Deep Clean",
      icon: Flame,
      items: ["Oven degreasing inside & out", "Rangehood & filters", "Behind & under appliances", "Cupboards inside & out", "Tile grout cleaning"],
    },
    {
      title: "Bathroom Intensive",
      icon: Droplets,
      items: ["Grout scrubbing & mold removal", "Shower head descaling", "Toilet inside & out", "Cabinet interiors", "Exhaust fan dismantled & cleaned"],
    },
    {
      title: "Living & Bedrooms",
      icon: Home,
      items: ["Baseboards & door frames", "Window tracks & frames", "Wardrobe interiors", "Light fittings & fans", "Behind furniture"],
    },
    {
      title: "Whole Home",
      icon: Sparkles,
      items: ["Walls spot-cleaned", "All switches & sockets", "Garage & laundry", "Cobweb removal", "Final inspection walk-through"],
    },
  ],
  audience: [
    { icon: Home, label: "Homeowners", description: "Give your home the thorough reset it needs after months of regular upkeep." },
    { icon: Key, label: "Moving In / Out", description: "Start fresh in your new home or leave your old one in perfect condition." },
    { icon: Briefcase, label: "Post-Renovation", description: "Remove construction dust, paint residue, and debris after a renovation." },
    { icon: Building2, label: "Businesses", description: "A thorough clean for offices, retail spaces, and commercial facilities." },
  ],
  benefits: [
    { icon: Sparkles, title: "Truly Thorough", description: "We clean places regular services miss — behind appliances, inside cupboards, grout lines and more." },
    { icon: Leaf, title: "Eco-Friendly", description: "Commercial-strength but environmentally safe products that protect your family and the planet." },
    { icon: Clock, title: "One-Time or Recurring", description: "Book as a one-off deep reset or schedule periodic deep cleans to maintain a pristine standard." },
    { icon: Award, title: "Satisfaction Guaranteed", description: "We do a walk-through with you at the end. Not happy? We fix it on the spot, free of charge." },
  ],
  pricing: [
    {
      name: "1–2 Bedroom",
      description: "Apartments and small homes",
      features: ["Full kitchen deep clean", "Bathroom intensive", "All living areas", "Eco-friendly products", "4–5 hour service"],
    },
    {
      name: "3–4 Bedroom",
      description: "Standard family homes",
      popular: true,
      features: ["Complete home deep clean", "Multiple bathrooms", "Oven & appliances", "Behind furniture cleaning", "6–8 hour service"],
    },
    {
      name: "5BR+ / Commercial",
      description: "Large homes and businesses",
      features: ["Whole property coverage", "Garage & laundry", "Custom checklist", "Team of cleaners", "Custom quote"],
    },
  ],
  faqs: [
    { question: "How is a deep clean different from a regular clean?", answer: "A regular clean maintains cleanliness week-to-week. A deep clean tackles everything accumulated over months — inside cupboards, oven interiors, grout lines, behind appliances, window tracks, and much more." },
    { question: "How long does a deep clean take?", answer: "For a standard 3-bedroom home, a deep clean typically takes 5–8 hours. Larger or heavily soiled properties may take longer. Our team can provide a more accurate estimate based on your specific property." },
    { question: "Do I need to be home during the deep clean?", answer: "You're welcome to stay, but it's not required. Many clients provide access and return to a transformed space. Our fully vetted team handles everything securely." },
    { question: "How often should I book a deep clean?", answer: "Most clients book a deep clean once or twice per year, or in combination with regular cleaning services. Post-renovation or pre-move scenarios may require a one-off booking." },
    { question: "Can I add carpet steam cleaning to my deep clean?", answer: "Absolutely. Carpet steam cleaning is available as an add-on and pairs perfectly with a deep clean for a complete property refresh." },
  ],
  cta: {
    heading: "Give Your Space the Reset It Deserves",
    subtext: "Professional deep cleaning across Italy. Eco-friendly, thorough, 100% satisfaction guaranteed.",
  },
};

// ── 5. Commercial Cleaning ────────────────────────────────────────────────────

export const commercialConfig: ServicePageConfig = {
  seo: {
    title: "Business & Commercial Cleaning Italy | Italia Clean",
    description: "Reliable commercial cleaning for offices, retail and warehouses across Italy. Police-checked staff, flexible scheduling, satisfaction guaranteed.",
    canonical: "https://www.freshpluscleaning.com.au/services/commercial",
  },
  hero: {
    badge: "Trusted by Italian Businesses",
    heading: "Professional Commercial Cleaning Across Italy",
    subheading: "A clean workspace means a productive, professional business.",
    image: "/services/commercial.jpg",
    imageAlt: "Spotless modern corporate office in Italy cleaned by Italia Clean commercial cleaning team",
  },
  overview: {
    heading: "Reliable Cleaning for Businesses of Every Size",
    text: "We provide reliable, professional cleaning services for businesses across Italy. From small offices to large warehouses, our experienced team maintains your workspace to the highest standards. Our staff is police-checked and trained in high-security protocols to protect your sensitive business assets and information.",
    highlights: [
      "Flexible scheduling — before, during or after business hours",
      "Police-checked, security-trained cleaning professionals",
      "Custom cleaning plans tailored to your industry and workspace",
    ],
    image: "/new/overview_commercial_cleaning.png",
    imageAlt: "Clean retail storefront and office common areas maintained by Italia Clean commercial cleaners",
  },
  included: [
    {
      title: "Office Cleaning",
      icon: Briefcase,
      items: ["Desks & workstations", "Common areas & reception", "Meeting rooms", "Kitchen & break room", "Restroom sanitization"],
    },
    {
      title: "Retail Cleaning",
      icon: Sparkles,
      items: ["Shopfront & display areas", "Fitting rooms", "Stock areas", "Floors & counters", "Window cleaning"],
    },
    {
      title: "Industrial & Warehouse",
      icon: Building2,
      items: ["Warehouse floors", "Loading docks", "Equipment cleaning", "Restrooms & facilities", "High-reach areas"],
    },
    {
      title: "Specialist Services",
      icon: Shield,
      items: ["Sanitization & disinfection", "Post-construction cleaning", "Carpet & upholstery", "Pressure washing exteriors", "Scheduled maintenance plans"],
    },
  ],
  audience: [
    { icon: Briefcase, label: "Offices & Corporates", description: "Maintain a professional, hygienic workspace that impresses clients and supports staff wellbeing." },
    { icon: Building2, label: "Retail Businesses", description: "Keep your store looking immaculate and welcoming for every customer, every day." },
    { icon: Users, label: "Schools & Facilities", description: "Safe, thorough cleaning for high-use educational and community facilities." },
    { icon: Home, label: "Warehouses & Industrial", description: "Industrial-grade cleaning for large facilities requiring heavy-duty equipment and expertise." },
  ],
  benefits: [
    { icon: Clock, title: "Flexible Scheduling", description: "We work around your hours — early morning, evenings, or weekends with zero disruption." },
    { icon: Shield, title: "Security Trained", description: "All staff are police-checked, insured, and trained in commercial security protocols." },
    { icon: Award, title: "12+ Years Experience", description: "Trusted by Italian businesses across every industry for consistent, high-quality results." },
    { icon: ThumbsUp, title: "Custom Plans", description: "Tailored cleaning schedules and checklists built around your specific industry requirements." },
  ],
  pricing: [
    {
      name: "Small Office",
      description: "Up to 100 sqm",
      features: ["Deep floor cleaning", "Desk & surface sanitization", "Bathroom intensive clean", "Kitchen & break room", "High-touch point disinfection"],
    },
    {
      name: "Medium Business",
      description: "100–300 sqm spaces",
      popular: true,
      features: ["Whole workspace clean", "Multiple zones covered", "Equipment sanitization", "Window cleaning included", "Flexible scheduling"],
    },
    {
      name: "Large Facility",
      description: "300+ sqm properties",
      features: ["Full facility coverage", "Specialist equipment", "Multi-zone deep clean", "After-hours available", "Custom quote provided"],
    },
  ],
  faqs: [
    { question: "Can you clean outside of business hours?", answer: "Yes. We offer early morning, evening, and weekend cleaning slots to ensure zero disruption to your business operations. Just let us know your preferred time window when booking." },
    { question: "Are your commercial cleaners police-checked?", answer: "Every member of our commercial cleaning team undergoes a thorough background check and is fully insured. Your business assets and data remain protected at all times." },
    { question: "Do you provide cleaning equipment and supplies?", answer: "Yes. Our commercial team arrives fully equipped with industrial-grade equipment and commercial cleaning solutions. You don't need to provide any supplies." },
    { question: "Can you create a custom cleaning schedule?", answer: "Absolutely. We work with you to create a tailored cleaning plan based on your industry, workspace size, foot traffic, and budget. Plans can be daily, weekly, fortnightly, or monthly." },
    { question: "Do you offer one-off commercial cleans?", answer: "Yes. Whether it's a post-renovation clean, a special event clean, or a one-off deep clean, we can accommodate single bookings for commercial properties of any size." },
  ],
  cta: {
    heading: "Keep Your Business Spotless — Effortlessly",
    subtext: "Trusted commercial cleaning across Italy. Flexible scheduling, vetted staff, satisfaction guaranteed.",
  },
};

// ── 6. Window Cleaning ────────────────────────────────────────────────────────

export const windowCleaningConfig: ServicePageConfig = {
  seo: {
    title: "Window Cleaning Italy | Streak-Free | Italia Clean",
    description: "Expert window cleaning across Italy using pure water technology. Streak-free results for homes and commercial buildings. Book online or call today.",
    canonical: "https://www.freshpluscleaning.com.au/services/window-cleaning",
  },
  hero: {
    badge: "Streak-Free Guarantee",
    heading: "Professional Window Cleaning Across Italy",
    subheading: "Crystal-clear glass, streak-free — every single time.",
    image: "/Landing/v2.jpeg",
    imageAlt: "Crystal-clear streak-free windows of an Italian home cleaned by Italia Clean window specialists",
  },
  overview: {
    heading: "Sparkling Windows That Transform Your Property",
    text: "Our professional window cleaning service uses advanced purified water technology and specialist squeegee techniques to leave your glass sparkling. Whether it's a modern apartment or a double-storey home, we ensure a streak-free finish on all glass surfaces, frames, and tracks — safely and efficiently.",
    highlights: [
      "Pure water technology for a chemical-free, streak-free finish",
      "Interior and exterior glass, frames, and tracks all cleaned",
      "Safe high-access solutions for multi-storey buildings",
    ],
    image: "/Landing/v4.jpeg",
    imageAlt: "Professional window cleaner polishing large glass panes on an Italian residential property",
  },
  included: [
    {
      title: "Residential Windows",
      icon: Eye,
      items: ["Interior & exterior glass", "Window frame wipe-down", "Track & sill cleaning", "Fly-screen cleaning", "Streak-free finish"],
    },
    {
      title: "Commercial Glass",
      icon: Building2,
      items: ["Shopfront glass", "Office windows", "Glass partitions", "Entrance doors", "Regular maintenance plans"],
    },
    {
      title: "High-Access Cleaning",
      icon: Sparkles,
      items: ["Multi-storey buildings", "Water-fed pole system", "Rope access for heights", "Safety-compliant methods", "No disruption to occupants"],
    },
    {
      title: "Frame & Track Care",
      icon: Shield,
      items: ["Aluminium frame polishing", "Track debris clearing", "Rubber seal inspection", "Mold removal from frames", "Comprehensive finish"],
    },
  ],
  audience: [
    { icon: Home, label: "Homeowners", description: "Brighten your home and maximise natural light with perfectly clean windows." },
    { icon: Briefcase, label: "Commercial Buildings", description: "Make a great first impression with sparkling storefront and office glass." },
    { icon: Key, label: "Rental Properties", description: "Keep your investment property in top condition for inspections and new tenants." },
    { icon: Building2, label: "Multi-Storey Properties", description: "Safe, specialist high-access window cleaning for apartments and commercial buildings." },
  ],
  benefits: [
    { icon: Sparkles, title: "Streak-Free Guarantee", description: "We use professional squeegees and microfibre technology for a perfect crystal-clear finish." },
    { icon: Leaf, title: "Chemical-Free Clean", description: "Pure water technology cleans without harsh chemicals and stays cleaner for longer." },
    { icon: Shield, title: "Full-Frame Care", description: "We clean the glass, frames, and tracks — a genuinely comprehensive result." },
    { icon: Award, title: "Satisfaction Guaranteed", description: "If your windows aren't sparkling, we return and make it right at no extra cost." },
  ],
  pricing: [
    {
      name: "Residential",
      description: "Apartments and single-storey homes",
      features: ["All exterior windows", "Interior glass", "Frame wipe-down", "Track clearing", "1–2 hour service"],
    },
    {
      name: "Standard Home",
      description: "Double-storey family homes",
      popular: true,
      features: ["Full interior & exterior", "High-access windows", "Frames & tracks", "Fly-screen cleaning", "2–4 hour service"],
    },
    {
      name: "Commercial",
      description: "Offices, shopfronts & large premises",
      features: ["Storefront glass", "Multi-level buildings", "Regular maintenance", "After-hours available", "Custom quote"],
    },
  ],
  faqs: [
    { question: "Do you clean both inside and outside windows?", answer: "Yes. Our standard residential service includes both interior and exterior glass, plus frame and track cleaning. You can also request exterior-only if preferred." },
    { question: "What is pure water technology?", answer: "We use water-fed poles that deliver purified, de-ionised water to your windows. Because it contains no dissolved minerals, it leaves zero spots or streaks as it dries — without any chemical detergents." },
    { question: "Can you clean windows on multi-storey buildings?", answer: "Yes. We have specialist equipment for high-access window cleaning including water-fed poles and, where required, rope access — all completed with strict safety compliance." },
    { question: "How often should I get my windows professionally cleaned?", answer: "For homes, most clients book every 3–6 months. Commercial properties typically benefit from monthly or quarterly cleaning to maintain a professional appearance." },
    { question: "Do I need to be home during the window clean?", answer: "For exterior-only cleaning, you don't need to be home. For interior cleaning, access to each room is required, so we ask that someone is present or that arrangements are made in advance." },
  ],
  cta: {
    heading: "Let the Light In — Book a Window Clean Today",
    subtext: "Crystal-clear, streak-free windows across Italy. Homes and commercial properties welcome.",
  },
};

// ── 7. Tile & Grout Cleaning ──────────────────────────────────────────────────

export const tileGroutConfig: ServicePageConfig = {
  seo: {
    title: "Tile & Grout Cleaning Services Italy | Italia Clean",
    description: "Expert tile and grout cleaning across Italy. High-pressure steam, mold removal, grout sealing. Restore your tiles to like-new condition today.",
    canonical: "https://www.freshpluscleaning.com.au/services/tile-grout",
  },
  hero: {
    badge: "Advanced Steam Restoration",
    heading: "Professional Tile & Grout Cleaning Across Italy",
    subheading: "Restore shine, eliminate mold, refresh your surfaces.",
    image: "/Landing/v3.jpeg",
    imageAlt: "Pristine white bathroom tiles with bright clean grout lines after Italia Clean tile restoration",
  },
  overview: {
    heading: "Restore Your Tiles to Their Original Brilliance",
    text: "Our professional tile and grout cleaning service uses advanced high-pressure steam technology to deep clean, sanitize, and restore your surfaces. From stubborn grease to embedded mold, we tackle years of buildup that regular mopping can't touch — making your tiles look brand new while ensuring a healthy, bacteria-free environment.",
    highlights: [
      "High-pressure steam penetrates deep into grout lines",
      "Mold, mildew, and bacteria eliminated completely",
      "Optional grout sealing to protect and extend results",
    ],
    image: "/Landing/v5.jpeg",
    imageAlt: "Close-up of freshly cleaned bathroom floor tiles and grout restored by Italia Clean steam cleaning",
  },
  included: [
    {
      title: "Bathroom Tiles",
      icon: Droplets,
      items: ["Shower recess & screen", "Floor & wall tiles", "Grout deep scrubbing", "Soap scum removal", "Mold & mildew treatment"],
    },
    {
      title: "Kitchen Tiles",
      icon: Flame,
      items: ["Backsplash degreasing", "Floor tile scrubbing", "Grout line cleaning", "Splashback restoration", "Anti-bacterial treatment"],
    },
    {
      title: "Outdoor Tiles",
      icon: TreePine,
      items: ["Patio & balcony tiles", "Poolside surfaces", "Moss & algae removal", "Environmental buildup", "Non-slip treatment"],
    },
    {
      title: "Sealing & Protection",
      icon: Shield,
      items: ["Grout sealing (add-on)", "Tile polishing & shine", "Long-lasting protection", "Easier future cleaning", "Colour-lock grout sealing"],
    },
  ],
  audience: [
    { icon: Home, label: "Homeowners", description: "Bring tired, stained tiles back to life without the cost of replacement." },
    { icon: Key, label: "Tenants Moving Out", description: "Ensure bathroom and kitchen tiles meet inspection standards for bond return." },
    { icon: Building2, label: "Commercial Properties", description: "Hygienic, professional-looking tiles in kitchens, bathrooms, and public areas." },
    { icon: Briefcase, label: "Renovation Prep", description: "Deep clean existing tiles before painting, resealing, or showcasing a property for sale." },
  ],
  benefits: [
    { icon: Sparkles, title: "Visible Transformation", description: "Grout goes from grey-black to its original colour. The difference is dramatic and immediate." },
    { icon: Leaf, title: "Eco-Safe Products", description: "Non-toxic formulas safe for your family, pets, and the environment — zero harsh residue." },
    { icon: Award, title: "Expert Technicians", description: "Fully trained in tile and grout restoration with specialist knowledge of all surface types." },
    { icon: Shield, title: "100% Guaranteed", description: "Sparkling tiles and bright grout lines guaranteed, or we return and fix it for free." },
  ],
  pricing: [
    {
      name: "Bathroom",
      description: "Single bathroom refresh",
      features: ["Tile cleaning", "Grout deep clean", "Mold removal", "Sanitization", "1–2 hour service"],
    },
    {
      name: "Kitchen & Bath",
      description: "Complete kitchen and bathroom",
      popular: true,
      features: ["All bathroom services", "Kitchen backsplash", "Floor tiles", "Grout sealing", "2–4 hour service"],
    },
    {
      name: "Whole Home",
      description: "All tiled areas in the property",
      features: ["All tiled areas", "Multiple bathrooms", "Kitchen & outdoor tiles", "Full grout sealing", "4–6 hour service"],
    },
  ],
  faqs: [
    { question: "Can you restore black or heavily stained grout?", answer: "In most cases, yes. Our high-pressure steam cleaning removes years of embedded dirt, mold, and bacteria. Severely damaged or crumbling grout may need regrouting, which we can advise on." },
    { question: "What is grout sealing and should I get it done?", answer: "Grout sealing applies a protective barrier over cleaned grout to prevent future staining and bacteria buildup. We highly recommend it after a deep clean — it significantly extends the results and makes regular cleaning much easier." },
    { question: "Is the cleaning safe for all tile types?", answer: "Yes. We adjust our pressure and products for different surfaces — porcelain, ceramic, natural stone, mosaic, and outdoor pavers. We assess the surface before beginning." },
    { question: "How long does tile and grout cleaning take?", answer: "A single bathroom typically takes 1–2 hours. A full home including kitchen and multiple bathrooms can take 4–6 hours depending on the size and condition of the tiles." },
    { question: "How long will the results last?", answer: "A professional tile and grout clean with sealing typically lasts 12–24 months before needing a repeat service, depending on how heavily the area is used and maintained." },
  ],
  cta: {
    heading: "Bring Your Tiles Back to Life",
    subtext: "Professional tile and grout cleaning across Italy. High-pressure steam, guaranteed results.",
  },
};

// ── 8. Solar Panel Cleaning ───────────────────────────────────────────────────

export const solarPanelConfig: ServicePageConfig = {
  seo: {
    title: "Expert Solar Panel Cleaning in Italy | Italia Clean",
    description: "Expert solar panel cleaning across Italy. Pure water, no chemicals, restore up to 25% lost efficiency. Residential and commercial systems serviced.",
    canonical: "https://www.freshpluscleaning.com.au/services/solar-panel",
  },
  hero: {
    badge: "Restore Peak Efficiency",
    heading: "Professional Solar Panel Cleaning Across Italy",
    subheading: "Maximize your energy output — clean panels produce more power.",
    image: "/Landing/v4.jpeg",
    imageAlt: "Gleaming solar panels on an Italian rooftop cleaned by Italia Clean for maximum energy efficiency",
  },
  overview: {
    heading: "Dirty Panels Cost You Money — We Fix That",
    text: "Dirty solar panels can lose up to 25% of their energy output due to dust, bird droppings, pollen, and environmental grime. Our professional cleaning service uses specialized soft-brush equipment and pure water technology to safely restore your panels to peak performance — without causing any surface damage or voiding your warranty.",
    highlights: [
      "Recover up to 25% lost efficiency with a professional clean",
      "Pure water, no chemicals — safe for all panel types and warranties",
      "Residential and large commercial solar systems serviced",
    ],
    image: "/services/solar.jpg",
    imageAlt: "Technician safely cleaning rooftop solar panels with pure water equipment across Italy",
  },
  included: [
    {
      title: "Panel Cleaning",
      icon: Sun,
      items: ["Soft-brush surface cleaning", "Bird dropping removal", "Dust & pollen elimination", "Pollen & debris clearing", "Pure water final rinse"],
    },
    {
      title: "Efficiency Check",
      icon: BarChart3,
      items: ["Pre/post output comparison", "Shading issue identification", "Debris hotspot inspection", "Panel integrity check", "Written report provided"],
    },
    {
      title: "Protection",
      icon: Shield,
      items: ["Bird proofing consultation", "Anti-soiling coating (add-on)", "Panel mount inspection", "Wiring visual check", "Maintenance scheduling"],
    },
    {
      title: "Maintenance Plans",
      icon: Recycle,
      items: ["Quarterly service plans", "Bi-annual cleaning", "Annual deep clean", "Priority scheduling", "Discount on repeat service"],
    },
  ],
  audience: [
    { icon: Home, label: "Homeowners with Solar", description: "Maximize the return on your solar investment with regular professional cleaning." },
    { icon: Building2, label: "Commercial Buildings", description: "Large-scale solar installations cleaned efficiently to maintain peak energy output." },
    { icon: Leaf, label: "Eco-Conscious Owners", description: "Ensure your green energy system runs at full efficiency for maximum environmental benefit." },
    { icon: Briefcase, label: "Property Investors", description: "Keep solar systems in top condition to attract eco-conscious tenants and buyers." },
  ],
  benefits: [
    { icon: Zap, title: "Up to 25% More Power", description: "A professionally cleaned system produces significantly more electricity — lower bills immediately." },
    { icon: Leaf, title: "Chemical-Free & Safe", description: "Pure water and soft brushes protect your panels and keep your warranty intact." },
    { icon: Award, title: "Specialist Team", description: "Trained in solar panel care and rooftop safety protocols for residential and commercial properties." },
    { icon: BarChart3, title: "Measurable ROI", description: "Track your efficiency improvements with our before/after performance assessment." },
  ],
  pricing: [
    {
      name: "Residential",
      description: "Home solar systems up to 20 panels",
      features: ["Up to 20 panels", "Soft-brush cleaning", "Pure water rinse", "Efficiency check", "1–2 hour service"],
    },
    {
      name: "Standard System",
      description: "Medium installations 20–40 panels",
      popular: true,
      features: ["20–40 panels", "Complete cleaning", "Performance assessment", "Debris removal", "2–3 hour service"],
    },
    {
      name: "Commercial",
      description: "Large-scale 40+ panel systems",
      features: ["40+ panels", "Scheduled maintenance", "Performance reports", "Priority service", "Custom quote"],
    },
  ],
  faqs: [
    { question: "How much efficiency do dirty solar panels lose?", answer: "Studies show that heavily soiled panels can lose 15–25% of their energy output. Even moderate dust and grime buildup reduces performance by 5–10%. Regular cleaning ensures you get the maximum return from your investment." },
    { question: "Will cleaning damage my solar panels or void my warranty?", answer: "No — our methods are specifically designed to be safe for all solar panel types. We use soft brushes and pure water (no harsh chemicals or abrasives), which is in line with manufacturer cleaning guidelines and will not void your warranty." },
    { question: "How often should solar panels be cleaned?", answer: "We recommend professional cleaning every 6–12 months for most Italian properties. If you're in a dusty area or have significant bird activity, more frequent cleaning (quarterly) may improve your results further." },
    { question: "Do you clean panels on steep or high roofs?", answer: "Yes. Our team is trained in height safety and equipped for residential and commercial rooftop access. We conduct a safety assessment before beginning any elevated work." },
    { question: "Can I clean my solar panels myself?", answer: "While possible, DIY cleaning risks scratching the glass surface with the wrong equipment, potentially reducing output and voiding warranties. Professional cleaning ensures optimal results without risk." },
  ],
  cta: {
    heading: "Stop Losing Money to Dirty Panels",
    subtext: "Professional solar panel cleaning across Italy. Recover your lost efficiency today.",
  },
};

// ── 9. Pressure Washing ───────────────────────────────────────────────────────

export const pressureWashingConfig: ServicePageConfig = {
  seo: {
    title: "Professional Pressure Washing Italy | Italia Clean",
    description: "Expert pressure washing across Italy. Driveways, decks, patios, building exteriors. Eco-friendly, surface-safe techniques. Book online today.",
    canonical: "https://www.freshpluscleaning.com.au/services/pressure-washing",
  },
  hero: {
    badge: "Restore Your Property's Kerb Appeal",
    heading: "Professional Pressure Washing Across Italy",
    subheading: "Blast away years of grime — driveways, decks, exteriors and more.",
    image: "/Landing/v5.jpeg",
    imageAlt: "Freshly pressure-washed driveway and patio at an Italian property restored by Italia Clean",
  },
  overview: {
    heading: "Transform Your Property's Exterior in a Single Visit",
    text: "Our professional pressure washing service uses state-of-the-art adjustable-PSI equipment and eco-friendly solutions to safely and effectively clean all exterior surfaces. From oil-stained driveways to weathered decks and moss-covered patios, we restore your property's kerb appeal and protect surfaces from long-term damage.",
    highlights: [
      "Adjustable pressure settings safe for every surface type",
      "Eco-friendly cleaning agents that protect gardens and waterways",
      "Driveways, patios, decks, fences, walls and building exteriors",
    ],
    image: "/new/overview_pressure_washing.png",
    imageAlt: "Before and after pressure washing — clean paved path and exterior walls by Italia Clean Italy",
  },
  included: [
    {
      title: "Driveways & Paths",
      icon: Waves,
      items: ["Concrete & paved driveways", "Oil & grease stain removal", "Tyre mark elimination", "Moss & weed removal", "Edge detailing"],
    },
    {
      title: "Decks & Patios",
      icon: TreePine,
      items: ["Timber & composite decking", "Patio paving stones", "Algae & mold removal", "Weathering restoration", "Stain pre-treatment"],
    },
    {
      title: "Building Exteriors",
      icon: Building2,
      items: ["Rendered & brick walls", "Fences & retaining walls", "Garage doors", "External stairs", "Soft-wash for delicate surfaces"],
    },
    {
      title: "Commercial Surfaces",
      icon: Briefcase,
      items: ["Car parks & loading areas", "Footpaths & public areas", "Large facility exteriors", "Graffiti removal", "Scheduled maintenance"],
    },
  ],
  audience: [
    { icon: Home, label: "Homeowners", description: "Instantly improve your home's appearance and protect surfaces from long-term weathering damage." },
    { icon: Briefcase, label: "Commercial Properties", description: "Keep business exteriors, car parks, and walkways clean, safe, and professionally presented." },
    { icon: Key, label: "Property Managers", description: "Maintain rental properties in top condition between tenancies with exterior pressure washing." },
    { icon: Building2, label: "Strata & Body Corporate", description: "Keep common areas, driveways, and building exteriors clean for all residents." },
  ],
  benefits: [
    { icon: Sparkles, title: "Instant Visual Impact", description: "Pressure washing delivers dramatic, visible results — driveways and exteriors look brand new." },
    { icon: Leaf, title: "Eco-Friendly Methods", description: "Water-efficient equipment and biodegradable agents protect your garden, pets, and waterways." },
    { icon: Shield, title: "Surface-Safe Pressure", description: "Adjustable PSI ensures effective cleaning without damaging delicate surfaces like render or timber." },
    { icon: Award, title: "Guaranteed Satisfaction", description: "We don't leave until your exterior looks its best. Not satisfied? We fix it at no extra cost." },
  ],
  pricing: [
    {
      name: "Driveway Only",
      description: "Standard driveway refresh",
      features: ["Single driveway", "Oil stain treatment", "Tyre mark removal", "Edge detailing", "1–2 hour service"],
    },
    {
      name: "Home Exterior",
      description: "Complete outdoor cleaning",
      popular: true,
      features: ["Driveway & paths", "Deck or patio", "External walls", "Fences included", "3–5 hour service"],
    },
    {
      name: "Commercial",
      description: "Large properties & businesses",
      features: ["Large surface areas", "Multi-level buildings", "Car parks", "Scheduled service", "Custom quote"],
    },
  ],
  faqs: [
    { question: "Is pressure washing safe for all surfaces?", answer: "Our equipment has adjustable PSI settings that we calibrate for each surface. We use lower pressure for delicate surfaces like rendered walls, timber decking, and roof tiles, and higher pressure for concrete and paved surfaces." },
    { question: "Can pressure washing remove oil stains from driveways?", answer: "Yes. We pre-treat oil and grease stains with specialist degreasers before pressure washing, which significantly improves removal. Very old or heavily saturated stains may require multiple treatments." },
    { question: "Will pressure washing damage my garden or plants?", answer: "We use eco-friendly, biodegradable cleaning agents and take care to direct runoff away from garden beds. Our methods are designed to minimize environmental impact." },
    { question: "How long does pressure washing take?", answer: "A standard driveway takes 1–2 hours. A full home exterior including driveway, patio, and walls typically takes 3–5 hours. Large commercial properties receive a custom time estimate." },
    { question: "How often should I have my property pressure washed?", answer: "For most homes, an annual pressure wash is sufficient to maintain appearances and prevent long-term buildup. Properties in high-humidity or tree-lined areas may benefit from bi-annual cleaning." },
  ],
  cta: {
    heading: "Transform Your Property's Exterior Today",
    subtext: "Professional pressure washing across Italy. Eco-friendly, surface-safe, satisfaction guaranteed.",
  },
};
//