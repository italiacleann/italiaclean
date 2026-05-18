import { useEffect, useRef, useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import {
  Star, Users, Trophy, Clock, Award, Heart, CheckCircle, Leaf,
  Shield, MapPin, Quote, Calendar, ThumbsUp, Sparkles, ArrowRight,
  Mail, ChevronLeft, ChevronRight, DollarSign, Settings,
} from "lucide-react";
import { LeafBtn, WaveDown, WaveUp, SectionHeading } from "@/components/ui/brand";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { useCountUp } from "@/hooks/useCountUp";
import {
  aboutPage, organization, breadcrumbList, faqPage, localBusiness,
} from "@/lib/schemas";

const EMAIL = "italiacleann@gmail.com";

// ── Data ──────────────────────────────────────────────────────────────────────

const stats = [
  { icon: Trophy, end: 12,    suffix: "+",  label: "Years Experience" },
  { icon: Users,  end: 5000,  suffix: "+",  label: "Homes Cleaned" },
  { icon: Star,   end: 4.9,   suffix: "★", label: "Average Rating", decimals: 1 },
  { icon: MapPin, end: 20,    suffix: "+",  label: "Cities Covered" },
];

const whyChoose = [
  {
    icon: Users,
    title: "Professional Staff",
    desc: "Vetted, background-checked cleaners trained in Italian hospitality standards.",
    color: "#1F7A63",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    desc: "Plant-based, allergy-safe formulas — gentle on kids, pets and the planet.",
    color: "#10B981",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    desc: "Book online in 60 seconds. Same-day, weekends and recurring plans available.",
    color: "#FFC857",
  },
  {
    icon: DollarSign,
    title: "Honest Pricing",
    desc: "Fixed fees agreed upfront. No surprise charges, no hidden surcharges, ever.",
    color: "#FFC857",
  },
  {
    icon: Shield,
    title: "Satisfaction Guarantee",
    desc: "Not happy? We'll come back and re-clean — at no extra charge, no questions.",
    color: "#1F7A63",
  },
  {
    icon: Settings,
    title: "Pro Equipment",
    desc: "Hospital-grade microfiber, HEPA vacuums and steam systems for spotless results.",
    color: "#10B981",
  },
];

const steps = [
  { step: "01", title: "Book Online",     desc: "Get an instant fixed-price quote in 60 seconds — no hidden fees.",                         icon: Calendar },
  { step: "02", title: "Schedule Service", desc: "Pick a time that suits you. We're available 7 days a week, including same-day.",         icon: Clock },
  { step: "03", title: "Professional Clean", desc: "Our vetted, insured team arrives on time and delivers a spotless result.",              icon: Sparkles },
  { step: "04", title: "Enjoy Clean Space", desc: "Relax in your fresh, sparkling home. Not happy? We'll come back at no charge.",          icon: ThumbsUp },
];

const testimonials = [
  {
    name: "Sarah Thompson", suburb: "Rome",
    text: "Absolutely exceptional service. The team transformed my apartment — every corner spotless. I've never seen my home look this clean. Highly recommend Italia Clean!",
    color: "linear-gradient(135deg, #1F7A63, #166B54)",
  },
  {
    name: "Marco Ferretti", suburb: "Milan",
    text: "Booked same-day for an urgent visit from family. They arrived within 3 hours and did an incredible job. Professional, punctual, and thoroughly impressive.",
    color: "linear-gradient(135deg, #FFC857, #E6A820)",
  },
  {
    name: "Emily Wilson", suburb: "Florence",
    text: "Best cleaning service I've used in Italy. The real estate agent was so impressed with the bond clean — got my full deposit back with no issues whatsoever!",
    color: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
  },
  {
    name: "Giulia Romano", suburb: "Venice",
    text: "They clean our office every week and the quality is consistently outstanding. Our whole team loves coming in on Monday to a fresh, perfectly clean workspace.",
    color: "linear-gradient(135deg, #F59E0B, #B45309)",
  },
  {
    name: "James O'Brien", suburb: "Bologna",
    text: "Professional, eco-friendly, and super effective. The carpet steam clean removed stains I thought were permanent. Will keep booking Italia Clean again and again.",
    color: "linear-gradient(135deg, #F43F5E, #BE123C)",
  },
  {
    name: "Natalie Chen", suburb: "Turin",
    text: "Transparent pricing, on-time arrival, and spotless results every time. Italia Clean has made cleaning one less thing I have to worry about. Absolutely love it.",
    color: "linear-gradient(135deg, #06B6D4, #0E7490)",
  },
];

const benefits = [
  "Eco-friendly, health-safe products — safe for kids and pets",
  "Fully trained, insured, and background-checked cleaners",
  "Same-day and last-minute bookings available",
  "Transparent fixed pricing — no hidden fees, no surprises",
  "100% satisfaction guarantee — we re-clean if you're not happy",
  "Available 7 days a week across all major Italian cities",
];

const faqs = [
  {
    question: "Who are your cleaning team members?",
    answer: "Every cleaner on our team is professionally trained, fully insured, and has passed a thorough background check. We have over 50 experienced cleaners operating across Italy, all dedicated to delivering our high standards on every single job.",
  },
  {
    question: "Are you insured and certified?",
    answer: "Yes. Italia Clean is fully licensed, insured, and certified. Our public liability insurance covers all work carried out in your home or business, giving you complete peace of mind throughout the entire cleaning process.",
  },
  {
    question: "What areas of Italy do you cover?",
    answer: "We service all major cities and surrounding areas across Italy — including Rome, Milan, Florence, Venice, Naples, Turin, Bologna, Palermo, and many more. Enter your city in our booking form to confirm availability.",
  },
  {
    question: "Do you use eco-friendly cleaning products?",
    answer: "Yes. We exclusively use health-first, eco-friendly cleaning products that are safe for children, pets, and the environment. Our products are professional-grade and highly effective without harsh or toxic chemicals.",
  },
  {
    question: "What is your satisfaction guarantee?",
    answer: "We offer a 100% satisfaction guarantee on every clean. If you're not completely happy, contact us within 24 hours and we'll return to re-clean the affected areas at absolutely no extra charge.",
  },
  {
    question: "How quickly can you book a clean?",
    answer: "We offer same-day bookings subject to availability. You can get an instant fixed-price quote online in under 60 seconds, then pick the time that works for you — we operate 7 days a week across Italy.",
  },
];

// ── Animated stat tile ───────────────────────────────────────────────────────
const StatTile = ({ icon: Icon, end, suffix, label, decimals = 0 }: {
  icon: typeof Trophy; end: number; suffix: string; label: string; decimals?: number;
}) => {
  const { ref, display } = useCountUp({ end, decimals });
  return (
    <div
      ref={ref}
      className="relative rounded-2xl p-7 md:p-8 text-center transition-all duration-500 hover:-translate-y-1.5 group overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(255,200,87,0.12), rgba(255,200,87,0))",
        }}
      />
      <div className="relative">
        <div
          className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
          style={{
            background: "rgba(255,200,87,0.16)",
            border: "1px solid rgba(255,200,87,0.3)",
          }}
        >
          <Icon className="w-6 h-6" style={{ color: "#FFC857" }} />
        </div>
        <div
          className="font-extrabold leading-none mb-2"
          style={{
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            color: "#FFC857",
            fontFamily: "'Montserrat', sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          {display}{suffix}
        </div>
        <div
          className="font-bold uppercase tracking-wider"
          style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.65)" }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

// ── Testimonial carousel ─────────────────────────────────────────────────────
const TestimonialCarousel = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scroll = (dir: -1 | 1) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector<HTMLDivElement>("[data-testimonial-card]");
    const w = card?.offsetWidth ?? 320;
    t.scrollBy({ left: (w + 24) * dir, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 -mx-4 px-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {testimonials.map((r) => (
          <div
            key={r.name}
            data-testimonial-card
            className="snap-start flex-shrink-0 w-[88%] sm:w-[420px] rounded-2xl p-7 transition-all duration-500"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.14)",
              backdropFilter: "blur(14px)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
            }}
          >
            <Quote
              className="h-9 w-9 mb-3 -scale-x-100"
              style={{ color: "rgba(255,200,87,0.4)" }}
            />
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="h-4 w-4" style={{ color: "#FFC857", fill: "#FFC857" }} />
              ))}
            </div>
            <p
              className="leading-[1.7] mb-6 text-[0.95rem]"
              style={{ color: "rgba(255,255,255,0.88)" }}
            >
              "{r.text}"
            </p>
            <div className="h-px mb-5" style={{ background: "rgba(255,255,255,0.14)" }} />
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-[1rem] shadow-lg"
                style={{ background: r.color }}
              >
                {r.name.charAt(0)}
              </div>
              <div>
                <div className="text-[0.92rem] font-semibold text-white flex items-center gap-1.5">
                  {r.name}
                  <CheckCircle className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
                </div>
                <div className="text-[0.78rem] font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {r.suburb}, Italy
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => scroll(-1)}
          aria-label="Previous testimonial"
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Next testimonial"
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
          style={{
            background: "#FFC857",
            border: "1px solid rgba(255,200,87,0.4)",
            boxShadow: "0 6px 20px rgba(255,200,87,0.4)",
          }}
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#1F7A63" }} />
        </button>
      </div>
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────

const About = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="About Italia Clean | Professional Cleaning Experts in Italy Since 2012"
        description="Meet the team behind Italy's most trusted cleaning service. 12+ years of professional residential and commercial cleaning across Italy. Fully insured, eco-friendly, 4.9★ rated."
        canonical="https://www.freshpluscleaning.com.au/about"
        type="website"
        schema={[
          aboutPage({
            name: "About Italia Clean Cleaning",
            url: "/about",
            description: "Italian cleaning experts since 2012 — vetted, insured, eco-friendly.",
            breadcrumbs: [
              { name: "Home", url: "/" },
              { name: "About", url: "/about" },
            ],
          }),
          organization(),
          localBusiness(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "About", url: "/about" },
          ]),
          faqPage(faqs),
        ]}
      />

      {/* ── 1. HERO — modern 2-column ─────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 bg-gradient-to-br from-[#F5F7F6] to-white">
        {/* Decorative floats */}
        <div
          aria-hidden
          className="absolute top-[18%] right-[6%] w-28 h-28 rounded-full border-[3px] opacity-20"
          style={{
            borderColor: "#FFC857",
            animation: "iclFloat 7s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden
          className="absolute bottom-[22%] left-[5%] w-16 h-16 rounded-[60%_40%_70%_30%] opacity-25"
          style={{
            background: "#FFC857",
            animation: "iclFloat 9s ease-in-out infinite reverse",
          }}
        />
        <div
          aria-hidden
          className="absolute top-[55%] right-[14%] w-10 h-10 rounded-full opacity-20"
          style={{
            background: "#1F7A63",
            animation: "iclFloat 11s ease-in-out infinite",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div
                className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full"
                style={{
                  background: "rgba(31,122,99,0.06)",
                  border: "1px solid rgba(31,122,99,0.15)",
                }}
              >
                <Star className="w-3.5 h-3.5" style={{ color: "#E6A820", fill: "#E6A820" }} />
                <span
                  className="font-bold tracking-[0.18em] uppercase"
                  style={{ fontSize: "0.72rem", color: "#1F7A63" }}
                >
                  About Italia Clean — Est. 2012
                </span>
              </div>

              <h1
                className="mb-5"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: "#1F7A63"
                }}
              >
                Cleaning homes with{" "}
                <span style={{ color: "#E6A820" }}>
                  care, precision
                </span>{" "}
                and Italian excellence.
              </h1>

              <p
                className="mb-8 max-w-xl text-[1.02rem] leading-[1.7]"
                style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontWeight: 400,
                  color: "#5a7090",
                }}
              >
                We're a family-rooted cleaning company that's been making Italian homes
                sparkle since 2012. Trained teams, eco-safe products, and a 100%
                satisfaction guarantee — every single time.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto">
                <LeafBtn href="/get-quote" size="lg" color="orange">
                  Book Your Clean
                  <ArrowRight className="w-4 h-4" />
                </LeafBtn>
                <a
                  href={`mailto:${EMAIL}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold rounded-full px-7 py-3.5 text-[0.92rem] transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "rgba(31,122,99,0.06)",
                    color: "#1F7A63",
                    border: "1.5px solid rgba(31,122,99,0.18)",
                  }}
                >
                  <Mail className="w-4 h-4" />
                  Email us
                </a>
              </div>

              {/* Floating badges */}
              <div className="flex flex-wrap items-center gap-2.5 max-w-2xl">
                {[
                  { icon: Leaf, label: "Eco Friendly" },
                  { icon: Shield, label: "Trusted Team" },
                  { icon: Award, label: "Professional Service" },
                  { icon: Star, label: "4.9★ Rated" },
                ].map(({ icon: Icon, label }, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2"
                    style={{
                      background: "rgba(31,122,99,0.04)",
                      border: "1px solid rgba(31,122,99,0.08)",
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: "#E6A820" }} />
                    <span className="font-semibold text-[0.78rem]" style={{ color: "#1F7A63" }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[480px]">
                {/* Gold accent box in background */}
                <div className="absolute -top-4 -left-4 w-full h-full rounded-[32px] bg-[#FFC857]/20 -z-10" />
                <div className="w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(31,122,99,0.15)] border-4 border-white transition-all duration-500 hover:scale-[1.02]">
                  <img
                    src="/new/hero-new.png"
                    alt="Italia Clean Professional Team"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Wave to next section */}
        <div className="absolute bottom-[-1px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
          <svg
            viewBox="0 0 1440 80"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ width: "100%", height: 70, display: "block" }}
          >
            <path
              d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ── 2. OUR STORY — split with collage ──────────────────────── */}
      <section className="relative py-24 md:py-28 px-4 bg-white overflow-hidden">
        <div
          aria-hidden
          className="absolute top-1/3 -right-32 w-96 h-96 rounded-full blur-[120px] opacity-[0.08]"
          style={{ background: "#1F7A63" }}
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT — image collage */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative max-w-lg mx-auto" style={{ aspectRatio: "1 / 1.05" }}>
              {/* Background floating shapes */}
              <div
                aria-hidden
                className="absolute -top-6 -left-6 w-28 h-28 rounded-2xl opacity-90"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,200,87,0.25), rgba(255,200,87,0.05))",
                  border: "1px dashed rgba(255,200,87,0.5)",
                  animation: "iclFloat 7s ease-in-out infinite",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-8 -right-4 w-24 h-24 rounded-full opacity-90"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(31,122,99,0.16), rgba(31,122,99,0.04))",
                  border: "1px solid rgba(31,122,99,0.25)",
                  animation: "iclFloat 9s ease-in-out infinite reverse",
                }}
              />

              {/* Main image */}
              <div
                className="absolute top-0 left-[8%] w-[70%] h-[68%] rounded-[28px] overflow-hidden z-10"
                style={{
                  boxShadow: "0 25px 60px rgba(31,122,99,0.25)",
                  transform: "rotate(-3deg)",
                  background: "linear-gradient(135deg, #1F7A63, #166B54)",
                }}
              >
                <img
                  src="/Landing/v1.jpeg"
                  alt="Italia Clean professional team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Secondary image — bottom right */}
              <div
                className="absolute bottom-0 right-0 w-[58%] h-[55%] rounded-[24px] overflow-hidden z-20"
                style={{
                  boxShadow: "0 25px 60px rgba(0,0,0,0.18)",
                  transform: "rotate(4deg)",
                  border: "5px solid white",
                }}
              >
                <img
                  src="/Landing/v3.jpeg"
                  alt="Pristine living space"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating stat card */}
              <div
                className="absolute top-[42%] -right-2 z-30 rounded-2xl px-5 py-4 flex items-center gap-3"
                style={{
                  background: "white",
                  boxShadow: "0 16px 40px rgba(31,122,99,0.18)",
                  animation: "iclFloat 6s ease-in-out infinite",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(31,122,99,0.1)" }}
                >
                  <Heart className="w-5 h-5" style={{ color: "#1F7A63" }} />
                </div>
                <div>
                  <div
                    className="font-extrabold leading-none"
                    style={{ color: "#1F7A63", fontSize: "1.2rem" }}
                  >
                    5,000+
                  </div>
                  <div className="text-[0.72rem] font-medium" style={{ color: "#5a7090" }}>
                    Italian homes loved
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — story */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p
              className="text-[0.78rem] font-bold uppercase tracking-[0.18em] mb-3"
              style={{ color: "#1F7A63" }}
            >
              Our Story
            </p>
            <h2
              className="font-extrabold mb-5"
              style={{
                fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                lineHeight: 1.2,
                color: "#1F7A63",
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              From a single Milan apartment to{" "}
              <span
                style={{
                  background: "linear-gradient(120deg, #FFC857 0%, #E6A820 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Italy's most trusted name.
              </span>
            </h2>
            <p
              className="text-[1.02rem] leading-[1.8] mb-5"
              style={{ color: "#5a7090" }}
            >
              We started in 2012 as a small family operation in Milan, helping local homes
              get truly clean — not just surface clean. Word of mouth turned a one-van
              service into a team of 50+ professionals serving every major Italian city.
            </p>
            <p
              className="text-[1.02rem] leading-[1.8] mb-8"
              style={{ color: "#5a7090" }}
            >
              The promise has never changed: respect for your home, eco-safe products, and
              a clean you can actually feel the difference of.
            </p>

            {/* Mini timeline */}
            <div className="space-y-4">
              {[
                { year: "2012", title: "The beginning", desc: "Founded as a family-run service in Milan." },
                { year: "2017", title: "Trust scales", desc: "Expanded to Rome, Florence and Turin via referrals." },
                { year: "2024", title: "Italy-wide", desc: "20+ cities, 50+ pros, 5,000+ happy clients." },
              ].map((row, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-white text-[0.78rem] tracking-wide flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, #1F7A63, #166B54)",
                        boxShadow: "0 6px 18px rgba(31,122,99,0.25)",
                      }}
                    >
                      {row.year}
                    </div>
                    {i < 2 && (
                      <div
                        aria-hidden
                        className="flex-1 w-px mt-2"
                        style={{ background: "linear-gradient(to bottom, rgba(31,122,99,0.3), transparent)" }}
                      />
                    )}
                  </div>
                  <div className="pb-2">
                    <div className="font-bold mb-1 text-[0.95rem]" style={{ color: "#1F7A63" }}>
                      {row.title}
                    </div>
                    <div className="text-[0.88rem] leading-relaxed" style={{ color: "#5a7090" }}>
                      {row.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. WHY CHOOSE US ───────────────────────────────────────── */}
      <section
        className="relative py-24 md:py-28 px-4 overflow-hidden"
        style={{ background: "#F0FAF6" }}
      >
        <div
          aria-hidden
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[420px] rounded-full blur-[140px] opacity-30"
          style={{ background: "white" }}
        />

        <div className="relative max-w-6xl mx-auto">
          <SectionHeading
            label="Why Choose Us"
            title="Built on the details others miss"
            subtitle="Six reasons 5,000+ Italian homes and businesses keep coming back to Italia Clean."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {whyChoose.map(({ icon: Icon, title, desc, color }, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 overflow-hidden"
                style={{
                  border: "1px solid rgba(31,122,99,0.08)",
                  boxShadow: "0 4px 20px rgba(31,122,99,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 24px 60px ${color}22`;
                  e.currentTarget.style.borderColor = `${color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(31,122,99,0.04)";
                  e.currentTarget.style.borderColor = "rgba(31,122,99,0.08)";
                }}
              >
                {/* animated top border */}
                <div
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                  style={{ background: `linear-gradient(90deg, ${color}, ${color}55)` }}
                />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    background: `linear-gradient(135deg, ${color}1c, ${color}08)`,
                    border: `1px solid ${color}30`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3
                  className="font-bold mb-2"
                  style={{
                    color: "#1F7A63",
                    fontSize: "1.12rem",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {title}
                </h3>
                <p className="text-[0.92rem] leading-[1.7]" style={{ color: "#5a7090" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Inline benefits row */}
          <div className="mt-12 grid sm:grid-cols-2 gap-3">
            {benefits.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl px-5 py-3.5"
                style={{
                  background: "white",
                  border: "1px solid rgba(31,122,99,0.08)",
                  boxShadow: "0 1px 4px rgba(31,122,99,0.04)",
                }}
              >
                <CheckCircle
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: "#1F7A63" }}
                />
                <span style={{ fontSize: "0.92rem", color: "#3a5a7a", lineHeight: "1.55" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. STATS — dark premium with counters ─────────────────── */}
      <WaveDown from="#F0FAF6" to="#1F7A63" />
      <section
        className="relative py-24 md:py-28 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1F7A63 0%, #166B54 60%, #0a1d35 130%)",
        }}
      >
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-25"
          style={{ background: "#FFC857" }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-20"
          style={{ background: "#FFC857" }}
        />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-14 md:mb-16">
            <p
              className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "rgba(255,200,87,0.95)" }}
            >
              By the Numbers
            </p>
            <h2
              className="font-extrabold text-white mb-4 leading-tight"
              style={{
                fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              A decade of trust, in one glance
            </h2>
            <p className="max-w-2xl mx-auto text-[1.02rem] leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              Real numbers from real Italian homes and businesses we've cleaned.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {stats.map((s, i) => (
              <StatTile key={i} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. PROCESS — moved into the old Team slot ─────────────── */}
      <WaveUp from="#1F7A63" to="white" />
      <section className="relative py-24 md:py-28 px-4 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="Our Process"
            title="Spotless in four simple steps"
            subtitle="From booking to clean home — here's exactly how it works."
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {/* Connecting dotted line on lg+ */}
            <div
              aria-hidden
              className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(31,122,99,0.3) 50%, transparent 50%)",
                backgroundSize: "10px 1px",
                backgroundRepeat: "repeat-x",
              }}
            />

            {steps.map(({ step, title, desc, icon: Icon }, i) => (
              <div
                key={i}
                className="relative flex flex-col items-center text-center group"
              >
                <div
                  className="relative z-10 w-20 h-20 rounded-2xl flex flex-col items-center justify-center mb-5 transition-all duration-500 group-hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(135deg, #1F7A63 0%, #166B54 100%)",
                    boxShadow: "0 12px 32px rgba(31,122,99,0.25)",
                  }}
                >
                  <Icon className="w-7 h-7 text-white mb-0.5" />
                  <span
                    className="font-bold tracking-wider"
                    style={{ fontSize: "0.6rem", color: "rgba(255,200,87,0.95)" }}
                  >
                    {step}
                  </span>
                </div>
                <h3
                  className="font-bold mb-2"
                  style={{ color: "#1F7A63", fontSize: "1.05rem", fontFamily: "'Montserrat', sans-serif" }}
                >
                  {title}
                </h3>
                <p
                  className="text-[0.9rem] leading-[1.7] max-w-[260px]"
                  style={{ color: "#5a7090" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TESTIMONIALS — glass carousel ───────────────────────── */}
      <WaveDown from="white" to="#1F7A63" />
      <section
        className="relative py-24 md:py-28 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1F7A63 0%, #166B54 70%, #0a1d35 130%)",
        }}
      >
        <div
          aria-hidden
          className="absolute top-1/4 left-0 w-96 h-96 rounded-full blur-[140px] opacity-20"
          style={{ background: "#FFC857" }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-[140px] opacity-15"
          style={{ background: "#FFC857" }}
        />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-14">
            <p
              className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "rgba(255,200,87,0.95)" }}
            >
              Testimonials
            </p>
            <h2
              className="font-extrabold text-white mb-4 leading-tight"
              style={{
                fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              What Italian homes are saying
            </h2>
            <div className="flex items-center justify-center gap-1.5 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5" style={{ color: "#FFC857", fill: "#FFC857" }} />
              ))}
              <span className="font-bold ml-2 text-white" style={{ fontSize: "1rem" }}>
                4.9 / 5
              </span>
              <span className="ml-2 text-[0.85rem]" style={{ color: "rgba(255,255,255,0.6)" }}>
                · 1,500+ verified reviews
              </span>
            </div>
          </div>

          <TestimonialCarousel />
        </div>
      </section>
      <WaveUp from="#1F7A63" to="#F0FAF6" />

      {/* ── 7. SERVICE AREAS — quick chips ─────────────────────────── */}
      <section className="relative py-20 md:py-24 px-4" style={{ background: "#F0FAF6" }}>
        <div className="max-w-5xl mx-auto text-center">
          <p
            className="text-[0.78rem] font-bold uppercase tracking-[0.18em] mb-3"
            style={{ color: "#1F7A63" }}
          >
            Service Areas
          </p>
          <h2
            className="font-extrabold mb-4 leading-tight"
            style={{
              fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
              color: "#1F7A63",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Cleaning all across Italy
          </h2>
          <p className="text-[1rem] mb-10 max-w-xl mx-auto" style={{ color: "#5a7090" }}>
            Major metros and surrounding suburbs.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Rome", "Milan", "Florence", "Venice", "Naples", "Turin",
              "Bologna", "Padua", "Verona", "Genoa", "Pisa", "Siena",
              "Modena", "Parma", "Trieste", "Bergamo", "Brescia", "Lucca",
            ].map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "white",
                  border: "1px solid rgba(31,122,99,0.15)",
                  color: "#1F7A63",
                  fontSize: "0.82rem",
                  boxShadow: "0 1px 4px rgba(31,122,99,0.04)",
                }}
              >
                <MapPin className="w-3 h-3" />
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. FINAL CTA — premium dark (now BEFORE FAQ per swap) ─── */}
      <WaveDown from="#F0FAF6" to="#1F7A63" />
      <section
        className="relative py-24 md:py-32 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1F7A63 0%, #166B54 60%, #0a1d35 130%)",
        }}
      >
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px] opacity-25"
          style={{ background: "#FFC857" }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[160px] opacity-15"
          style={{ background: "#FFC857" }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{
              background: "rgba(255,200,87,0.18)",
              border: "1px solid rgba(255,200,87,0.4)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
            <span
              className="font-bold uppercase tracking-[0.18em]"
              style={{ fontSize: "0.72rem", color: "#FFC857" }}
            >
              Your Clean Home Awaits
            </span>
          </div>

          <h2
            className="font-extrabold text-white mb-6 leading-[1.05]"
            style={{
              fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Book a clean today —{" "}
            <span
              style={{
                background: "linear-gradient(120deg, #FFC857 0%, #FFE9A8 50%, #FFC857 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              get your free quote in 60 seconds.
            </span>
          </h2>

          <p
            className="mb-10 mx-auto text-[1.05rem] leading-relaxed max-w-xl"
            style={{ color: "rgba(255,255,255,0.78)" }}
          >
            Join 5,000+ Italian homes and businesses who trust Italia Clean for a spotless
            space, every time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <LeafBtn href="/get-quote" size="lg" color="orange">
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </LeafBtn>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 font-bold rounded-full px-7 py-3.5 text-[0.92rem] transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.14)",
                color: "white",
                border: "1.5px solid rgba(255,255,255,0.35)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Mail className="w-4 h-4" />
              Email us
            </a>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto">
            {[
              { icon: Shield, label: "Fully insured" },
              { icon: Leaf, label: "Eco-friendly" },
              { icon: Star, label: "4.9★ rated" },
            ].map(({ icon: Icon, label }, i) => (
              <div
                key={i}
                className="rounded-2xl px-3 py-4 sm:p-5 flex flex-col items-center justify-center gap-2"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Icon className="w-5 h-5" style={{ color: "#FFC857" }} />
                <span
                  className="font-semibold text-white"
                  style={{ fontSize: "0.78rem" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. FAQ — moved AFTER the CTA per swap ─────────────────── */}
      <WaveUp from="#1F7A63" to="white" />
      <section className="relative py-24 md:py-28 px-4 bg-white overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            label="FAQ"
            title="Frequently asked questions"
            subtitle="Quick answers about our team, products, service areas, and guarantees."
          />

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`about-faq-${i}`}
                className="bg-white rounded-2xl border border-gray-200/70 px-6 shadow-[0_1px_3px_rgba(0,0,0,0.02),0_2px_12px_rgba(0,0,0,0.03)] data-[state=open]:shadow-[0_4px_24px_rgba(0,0,0,0.06)] data-[state=open]:border-[#1F7A63]/20 transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-semibold text-[#1F7A63] hover:no-underline py-5 text-[15px]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#5a7090] leading-[1.7] pb-5 text-[14px]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Back-to-top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed bottom-6 left-6 z-40 rounded-full transition-all duration-500 hover:scale-110"
        style={{
          width: 44,
          height: 44,
          background: "white",
          border: "1px solid rgba(31,122,99,0.18)",
          color: "#1F7A63",
          boxShadow: "0 8px 24px rgba(31,122,99,0.18)",
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? "auto" : "none",
          transform: scrolled ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <ChevronLeft className="w-5 h-5 mx-auto rotate-90" />
      </button>

      <style>{`
        @keyframes iclFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-12px) rotate(3deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-12px) rotate(4deg); }
        }
      `}</style>
    </div>
  );
};

export default About;
