import { useEffect } from "react";
import { AccordionForm } from "@/components/booking/AccordionForm";
import { SEOHead } from "@/components/SEOHead";
import { service, faqPage, localBusiness, organization, breadcrumbList } from "@/lib/schemas";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import {
  calculateTotalPrice,
  bedroomOptions,
  extraServices,
  getActiveBundle,
  isSixPlusBedroomQuoteOnly,
  serviceCategories,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Landing shared components
import { LandingHeader } from "@/components/landing/eol/LandingHeader";
import { LandingFooter } from "@/components/landing/eol/LandingFooter";

// Conversion boosters
import { LiveBookingNotification } from "@/components/landing/eol/LiveBookingNotification";
import { WhatsAppButton } from "@/components/landing/eol/WhatsAppButton";
import { MobileStickyBar } from "@/components/landing/eol/MobileStickyBar";

// UI + icons
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Phone,
  Shield,
  Star,
  Clock,
  Award,
  Users,
  Calendar,
  Leaf,
  MapPin,
  ThumbsUp,
  DollarSign,
  CalendarCheck,
  SmilePlus,
  Quote,
  Sparkles,
  Home,
  FileCheck,
} from "lucide-react";

// --- FAQ Data ----------------------------------------------------------------

const deepCleanFAQs = [
  {
    question: "What's included in a deep clean?",
    answer:
      "Everything in a regular clean plus: inside oven and rangehood, inside all cupboards and drawers, skirting boards and door frames, detailed wall spot cleaning, window tracks and frames, behind and under all moveable furniture and appliances, deep bathroom scrub including grout.",
  },
  {
    question: "How is deep cleaning different from regular cleaning?",
    answer:
      "Regular cleaning maintains a clean home. Deep cleaning is intensive � we spend 6-10 hours going into every corner, inside appliances, behind furniture, and tackling built-up grime that regular cleaning doesn't address.",
  },
  {
    question: "How much does deep cleaning cost?",
    answer:
      "Prices start from $249 for a 1-bedroom home. Use our instant pricing calculator to get your exact quote based on your home size and any extras.",
  },
  {
    question: "How long does a deep clean take?",
    answer:
      "Typically 6-10 hours depending on the size and condition of your home. We take the time needed to do a thorough job � no rushing.",
  },
  {
    question: "Do I need to be home during the deep clean?",
    answer:
      "No. Just ensure we have access. Many clients leave a key or access code. We're fully insured and police-checked.",
  },
  {
    question: "When should I book a deep clean?",
    answer:
      "We recommend deep cleaning when: moving into a new home, before or after renovations, before selling, seasonally (every 3-6 months), or anytime your home needs a reset.",
  },
  {
    question: "Do you bring your own equipment and products?",
    answer:
      "Yes. We bring all professional-grade, eco-friendly products and equipment. Hospital-grade cleaning without harsh chemicals.",
  },
  {
    question: "Which Italy areas do you service?",
    answer:
      "All of metropolitan Italy � CBD, city centre, and surrounding regions including Palermo, Genoa, Naples, and Turin.",
  },
];

// --- SEO Schemas -------------------------------------------------------------
const deepUrl = "/deep-cleaning";
const deepSchemas = [
  service({
    name: "Deep Cleaning Italy",
    description:
      "Professional deep cleaning service in Italy with guaranteed results. Hospital-grade clean, eco-friendly products, instant online pricing from $249.",
    url: deepUrl,
    serviceType: "CleaningService",
    offers: { price: "249", priceCurrency: "AUD" },
  }),
  faqPage(deepCleanFAQs),
  localBusiness(),
  organization(),
  breadcrumbList([
    { name: "Home", url: "/" },
    { name: "Deep Cleaning", url: deepUrl },
  ]),
];

// --- Inline Section Components -----------------------------------------------

/* -- HeroSection -- */

function HeroSection() {
  const stats = [
    { icon: Users, value: "5,000+", label: "Deep Cleans" },
    { icon: Star, value: "4.9", label: "Star Rating" },
    { icon: ThumbsUp, value: "100%", label: "Satisfaction" },
    { icon: Calendar, value: "12+", label: "Years Exp." },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/Deep_cleaning.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1228]/95 via-[#0f1d3d]/92 to-[#1e3a8a]/93" />
      </div>

      {/* Decorative floating orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#1F7A63]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-indigo-400/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F0FAF6]0/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
        {/* Trust badge row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { icon: Shield, label: "Guaranteed Results" },
            { icon: Leaf, label: "Eco-Friendly" },
            { icon: Clock, label: "Same-Day Available" },
          ].map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-5 py-2 text-xs sm:text-sm font-semibold text-white/95 shadow-lg shadow-black/5"
            >
              <badge.icon className="h-3.5 w-3.5 text-[#fbbf24]" />
              {badge.label}
            </span>
          ))}
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-7 max-w-4xl mx-auto">
          Italy's Premium
          <br />
          Deep Cleaning Service
          <span className="block mt-3 bg-gradient-to-r from-[#FFC857] via-[#fbbf24] to-[#FFC857] bg-clip-text text-transparent drop-shadow-sm text-2xl sm:text-3xl md:text-4xl">
            From $249 � Guaranteed Results
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/85 font-normal leading-relaxed max-w-3xl mx-auto mb-12">
          Beyond surface clean � we reach every corner, every crevice, every
          forgotten spot. Your home, restored to perfection.
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#instant-quote">
            <Button
              size="lg"
              className="relative bg-gradient-to-r from-[#FFC857] to-[#E6A820] hover:from-[#E6A820] hover:to-[#b45309] text-black font-bold text-lg px-12 py-7 rounded-xl shadow-[0_8px_30px_rgba(245,158,11,0.35)] hover:shadow-[0_12px_40px_rgba(245,158,11,0.45)] hover:scale-[1.03] transition-all duration-300"
            >
              See Instant Pricing
            </Button>
          </a>
          <a href="tel:03148932631">
            <Button
              size="lg"
              variant="outline"
              className="bg-white/8 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#1F7A63] font-bold text-lg px-12 py-7 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:scale-[1.03] transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call: 03148932631
            </Button>
          </a>
        </div>

        {/* Floating stats card */}
        <div className="inline-flex flex-wrap justify-center items-center bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center px-5 sm:px-7 py-4 sm:py-5 ${
                i < stats.length - 1 ? "sm:border-r border-white/10" : ""
              }`}
              style={{ minWidth: "calc(50% - 1px)" }}
            >
              <s.icon className="h-5 w-5 text-[#fbbf24] mx-auto mb-1.5" />
              <div className="text-xl sm:text-2xl font-extrabold text-white leading-none tracking-tight">
                {s.value}
              </div>
              <div className="text-[10px] sm:text-xs text-white/55 mt-1 font-medium uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/25 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce-gentle" />
        </div>
      </div>
    </section>
  );
}

/* -- TrustBarSection -- */

function TrustBarSection() {
  const items = [
    { icon: Sparkles, label: "Hospital-Grade Clean" },
    { icon: Shield, label: "Fully Insured" },
    { icon: Leaf, label: "Eco-Friendly Products" },
    { icon: ThumbsUp, label: "Guaranteed Results" },
    { icon: MapPin, label: "Italy Wide" },
  ];

  return (
    <section className="relative bg-gradient-to-r from-[#0f1d3d] via-[#1e3a8a] to-[#0f1d3d] py-5 overflow-hidden">
      {/* Subtle shimmer overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 8s linear infinite",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-3">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center">
            <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                <item.icon className="h-3.5 w-3.5 text-[#fbbf24]" />
              </div>
              <span>{item.label}</span>
            </div>
            {i < items.length - 1 && (
              <div className="hidden sm:block w-px h-4 bg-white/15 ml-3 sm:ml-4" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* -- HowItWorksSection -- */

function HowItWorksSection() {
  const steps = [
    {
      num: 1,
      icon: DollarSign,
      title: "Get Your Instant Price",
      description:
        "Tell us your home size and we'll show your exact deep cleaning price instantly.",
    },
    {
      num: 2,
      icon: CalendarCheck,
      title: "We Confirm & Schedule",
      description:
        "Quick call to understand your priorities and lock in your preferred date.",
    },
    {
      num: 3,
      icon: SmilePlus,
      title: "Experience the Difference",
      description:
        "Our expert team spends 6-10 hours transforming your home from top to bottom.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-white to-gray-50/50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Three simple steps to a transformed home
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[20%] right-[20%] h-[2px]">
            <div className="h-full bg-gradient-to-r from-[#1F7A63]/0 via-[#1F7A63]/25 to-[#1F7A63]/0 rounded-full" />
          </div>

          {steps.map((step) => (
            <div
              key={step.num}
              className={`landing-animate landing-stagger-${step.num} relative flex flex-col items-center text-center`}
            >
              {/* Outer ring */}
              <div className="relative z-10 mb-7">
                <div className="absolute inset-0 -m-2 rounded-full bg-[#1F7A63]/8" />
                <div className="relative flex items-center justify-center w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#1F7A63] to-[#1F7A63] text-white shadow-xl shadow-[#1F7A63]/20">
                  <step.icon className="h-7 w-7" />
                </div>
                {/* Step number badge */}
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FFC857] text-[11px] font-bold text-black flex items-center justify-center shadow-lg">
                  {step.num}
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#0f172a] mb-2.5">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-[280px] text-[15px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- BenefitsSection -- */

function BenefitsSection() {
  const benefits = [
    {
      icon: Sparkles,
      title: "Hospital-Grade Clean",
      description:
        "We go far beyond regular cleaning � inside ovens, behind appliances, deep scrubbing grout, sanitising every surface.",
      accent: "from-[#1F7A63] to-[#1F7A63]",
    },
    {
      icon: DollarSign,
      title: "All-Inclusive Pricing",
      description:
        "Oven, rangehood, cupboards, skirting boards and more � all included in your base price. No hidden extras.",
      accent: "from-[#1F7A63] to-[#1F7A63]",
    },
    {
      icon: Home,
      title: "Perfect for Special Occasions",
      description:
        "Moving in, post-renovation, pre-sale, or just haven't cleaned in a while. Deep cleaning resets your home.",
      accent: "from-[#E6A820] to-[#FFC857]",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly & Safe",
      description:
        "Professional-grade products that are safe for your family, pets, and the environment.",
      accent: "from-[#7c3aed] to-[#8b5cf6]",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F0EBD8]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Why Italia Clean
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Why Choose Italia Clean Deep Cleaning?
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Italy's most trusted deep cleaning specialists
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`landing-animate landing-stagger-${i + 1} group relative bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1.5 transition-all duration-500 p-7 border border-gray-100/80 overflow-hidden`}
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${b.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${b.accent} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <b.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="text-[17px] font-bold text-[#0f172a] mb-2.5 leading-snug">
                {b.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-[14px]">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- TestimonialsSection -- */

function TestimonialsSection() {
  const reviews = [
    {
      name: "Rachel Kim",
      suburb: "Lucca",
      text: "We hadn't deep cleaned in over a year and the transformation was incredible. They spent 8 hours and the house looked brand new. Every cupboard, every corner.",
      color: "bg-[#F0FAF6]0",
    },
    {
      name: "Ben O'Brien",
      suburb: "South Italy",
      text: "Booked a deep clean before putting our house on the market. The agent said it added thousands to the presentation. Money well spent.",
      color: "bg-[#1F7A63]",
    },
    {
      name: "Priya Sharma",
      suburb: "Monza",
      text: "The team was so thorough � they cleaned inside the oven, behind the fridge, and even scrubbed the tile grout. Things I'd been putting off for months.",
      color: "bg-violet-500",
    },
    {
      name: "Daniel Costa",
      suburb: "Perugia",
      text: "Just moved into a new place and wanted it properly cleaned before unpacking. Italia Clean made it feel truly ours. Spotless from top to bottom.",
      color: "bg-amber-500",
    },
    {
      name: "Hannah Mitchell",
      suburb: "Armadale",
      text: "Post-renovation deep clean was exactly what we needed. Dust everywhere � they got every surface, window track, and light fitting. Incredible job.",
      color: "bg-rose-500",
    },
    {
      name: "Tom Nguyen",
      suburb: "Bergamo",
      text: "I book a deep clean every 6 months and it makes such a difference. The regular clean maintains it, but the deep clean transforms it.",
      color: "bg-cyan-500",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-[#F0FAF6]/60 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-64 h-64 bg-amber-50/50 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Italy Homeowners Love Our Deep Cleans
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Thousands of homes transformed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`landing-animate landing-stagger-${(i % 4) + 1} group relative bg-white rounded-2xl p-7 border border-gray-100/80 shadow-[0_1px_3px_rgba(0,0,0,0.03),0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-500`}
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-[#1F7A63]/8 mb-3 -scale-x-100" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 text-[#FFC857] fill-[#FFC857]"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-[1.7] text-[15px] mb-6">
                "{r.text}"
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-5" />

              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0f172a] flex items-center gap-1.5">
                    {r.name}
                    {/* Verified badge */}
                    <svg className="w-4 h-4 text-[#1F7A63]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="text-xs text-gray-400 font-medium">{r.suburb}, Italy</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- FAQSection -- */

function FAQSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#F0FAF6]/40 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14 sm:mb-16 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Everything you need to know about our deep cleaning service
          </p>
        </div>

        <Accordion type="single" collapsible className="landing-animate space-y-3">
          {deepCleanFAQs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-white rounded-2xl border border-gray-200/70 px-6 shadow-[0_1px_3px_rgba(0,0,0,0.02),0_2px_12px_rgba(0,0,0,0.03)] data-[state=open]:shadow-[0_4px_24px_rgba(0,0,0,0.06)] data-[state=open]:border-[#1F7A63]/20 transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-[#0f172a] hover:no-underline py-5 text-[15px]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 leading-[1.7] pb-5 text-[14px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* -- FinalCTASection -- */

function FinalCTASection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1d3d] via-[#1e3a8a] to-[#1F7A63]" />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1F7A63]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center text-white landing-animate">
        {/* Pulsing badge */}
        <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-6 py-2.5 text-sm font-semibold mb-10 shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
              style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }}
            />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
          </span>
          Same-Day Available
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight mb-7 leading-[1.1]">
          Ready for a Truly
          <br />
          Deep Clean?
        </h2>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-12 font-light">
          Join thousands of Italy homeowners who've experienced the Italia Clean
          deep clean difference. Get your instant price now � no obligation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#instant-quote">
            <Button
              size="lg"
              className="relative bg-gradient-to-r from-[#FFC857] to-[#E6A820] hover:from-[#E6A820] hover:to-[#b45309] text-black font-bold text-lg px-12 py-7 rounded-xl shadow-[0_8px_30px_rgba(245,158,11,0.35)] hover:shadow-[0_12px_40px_rgba(245,158,11,0.45)] hover:scale-[1.03] transition-all duration-300"
            >
              See Instant Pricing
            </Button>
          </a>
          <a href="tel:03148932631">
            <Button
              size="lg"
              variant="outline"
              className="bg-white text-[#1F7A63] hover:bg-gray-50 font-bold text-lg px-12 py-7 rounded-xl border-2 border-white shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:scale-[1.03] transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call: 03148932631
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Main Page Component -----------------------------------------------------

const DeepCleaningLanding = () => {
  useScrollAnimation();

  // Fire landing page view event
  useEffect(() => {
    if (typeof gtag !== "undefined") {
      gtag("event", "landing_page_view", {
        event_category: "engagement",
        event_label: "deep_cleaning_landing",
        page_path: "/deep-cleaning",
      });
    }
  }, []);

  const handleSubmit = async (formState: InstantQuoteFormState): Promise<string> => {
    const pricing = calculateTotalPrice(
      formState,
      bedroomOptions,
      extraServices,
      getActiveBundle(formState.furnished, formState.selectedService)
    );
    const selectedService = serviceCategories.find((s) => s.id === formState.selectedService);

    const isCommercial = formState.selectedService === "commercial";
    const isQuoteFlow =
      selectedService?.pricingMode === "quote-only" ||
      isSixPlusBedroomQuoteOnly(formState.selectedService, formState.bedrooms);

    const bookingData = {
      service_type: formState.selectedService,
      service_name: selectedService?.name || "",
      service_size: isCommercial ? formState.numberOfRooms : formState.bedrooms,
      property_type: isCommercial ? formState.commercialPropertyType : formState.propertyType,
      furnished: isCommercial ? null : formState.furnished,
      bathrooms: isCommercial ? null : formState.bathrooms,
      commercial_property_type: isCommercial ? formState.commercialPropertyType : null,
      number_of_rooms: isCommercial ? formState.numberOfRooms : null,
      approximate_area: isCommercial ? formState.approximateArea : null,
      building_type: isCommercial ? formState.buildingType : null,
      selected_extras: formState.selectedExtras,
      bundle_selected: formState.bundleSelected,
      original_price: pricing.subtotal,
      discount_amount: pricing.promoDiscount,
      final_price: pricing.total,
      same_day_booking: formState.sameDayBooking,
      promo_code: formState.promoCode || null,
      promo_discount: pricing.promoDiscount,
      preferred_date: formState.preferredDate?.toISOString().split("T")[0] || null,
      preferred_time: formState.preferredTime,
      first_name: formState.firstName,
      last_name: formState.lastName,
      email: formState.email,
      phone: formState.phone,
      address: formState.address,
      suburb: formState.suburb,
      postcode: formState.postcode,
      comments: formState.comments,
      agreed_to_terms: formState.agreedToTerms,
      terms_agreed_at: formState.agreedToTerms ? new Date().toISOString() : null,
      status: "pending",
    };

    try {
      const { data, error } = await supabase
        .from("instant_bookings")
        .insert(bookingData)
        .select("id")
        .single();

      if (error) {
        console.error("Database error:", error);
        toast.error("Something went wrong. Please try again.");
        throw error;
      }

      // Mark promo code as used
      if (formState.promoCode && formState.promoValidated) {
        try {
          await supabase
            .from("promo_subscribers")
            .update({
              is_used: true,
              used_at: new Date().toISOString(),
              used_booking_id: data.id,
            })
            .eq("promo_code", formState.promoCode);
        } catch (promoError) {
          console.error("Promo update error:", promoError);
        }
      }

      // Send email notification
      try {
        const extraServiceNames: Record<string, string> = {};
        extraServices.forEach((extra) => {
          extraServiceNames[extra.id] = extra.name;
        });

        await supabase.functions.invoke("email-dispatch", {
          body: {
            type: "instant_booking",
            booking: { id: data.id, ...bookingData },
            extraServiceNames,
            adminEmail: "italiacleann@gmail.com",
          },
        });
      } catch (emailError) {
        console.error("Email notification error:", emailError);
      }

      // Fire Google Ads conversion
      if (typeof gtag !== "undefined") {
        gtag("event", "conversion", {
          send_to: "AW-17525851975/avIKCMDsq5MbEMeO_aRB",
          value: pricing.total,
          currency: "AUD",
        });
        gtag("event", "booking_confirmed", {
          event_category: "conversion",
          event_label: isQuoteFlow ? "quote_request" : "instant_booking",
          service_type: formState.selectedService,
          value: pricing.total,
        });
      }

      toast.success(
        isQuoteFlow
          ? "Quote request submitted! We'll contact you shortly to confirm details."
          : "Booking confirmed! We'll contact you shortly."
      );
      return data.id;
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit booking. Please try again.");
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Deep Cleaning Italy | From $249 | Guaranteed Results"
        description="Italy's premium deep cleaning service. Hospital-grade clean, eco-friendly products, instant pricing from $249. Same-day available. Book online now!"
        canonical="https://www.freshpluscleaning.com.au/deep-cleaning"
        schema={deepSchemas}
      />

      {/* Isolated layout � no Navigation, custom header */}
      <LandingHeader />
      <HeroSection />
      <TrustBarSection />
      <HowItWorksSection />
      <BenefitsSection />

      {/* -- Instant Quote Form Section -- */}
      <section
        id="instant-quote"
        className="relative py-20 sm:py-28 scroll-mt-16 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FFF3D6 0%, #F0FDF4 30%, #F8FAF9 60%, #FAFAFA 100%)",
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC857]/30 to-transparent" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-[#FFC857]/30/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-teal-100/20 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-14 landing-animate">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
              Instant Calculator
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
              Get Your Instant Price
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Select your property details below and see your exact price in
              real time � no callbacks, no waiting.
            </p>
          </div>

          <AccordionForm onSubmit={handleSubmit} initialService="deep-cleaning" hideServiceSelection showPromoPopup={false} />
        </div>
      </section>

      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
      <LandingFooter />

      {/* Conversion Boosters */}
      <LiveBookingNotification serviceLabel="deep cleaning" />
      <WhatsAppButton />
      <MobileStickyBar />
    </div>
  );
};

export default DeepCleaningLanding;
