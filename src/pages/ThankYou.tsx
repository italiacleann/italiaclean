import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import logo from "/logo.png";
import {
  Mail, CheckCircle, Star, Shield, Leaf, ArrowRight, Clock,
  Sparkles, Zap, BadgeCheck, HeartHandshake, Calendar, MapPin,
  Home as HomeIcon, Quote, ChevronRight, Send, Users, Wand2,
} from "lucide-react";

const EMAIL = "italiacleann@gmail.com";

const TIMELINE = [
  { icon: Mail,    title: "We review your request",        desc: "Your details land straight in our inbox — we triage and assign within minutes.",          eta: "~5 min" },
  { icon: Users,   title: "Our cleaning team contacts you", desc: "A real person from our Italian team reaches out to confirm the details.",                eta: "Within 30 min" },
  { icon: Calendar,title: "We schedule your service",      desc: "Pick a slot that suits you — we work 7 days a week, including same-day where possible.", eta: "Same day" },
  { icon: Sparkles,title: "We deliver a spotless clean",   desc: "Vetted pros, eco-safe products, 100% satisfaction guarantee on every visit.",             eta: "On the day" },
];

const TRUST = [
  { icon: Shield,        title: "Fully Insured",          desc: "Public liability cover on every job, every cleaner.",       accent: "#1F7A63" },
  { icon: Leaf,          title: "Eco-Friendly Products",  desc: "Plant-based, allergy-safe — gentle on kids and pets.",      accent: "#10B981" },
  { icon: BadgeCheck,    title: "Bond Back Guarantee",    desc: "End-of-lease cleans backed for 7 days — your bond protected.", accent: "#FFC857" },
  { icon: HeartHandshake,title: "Satisfaction Promise",   desc: "Not happy? We'll come back and re-clean at no charge.",      accent: "#1F7A63" },
  { icon: Zap,           title: "Fixed Transparent Pricing", desc: "No surprises. The number we quote is the number you pay.", accent: "#FFC857" },
];

const RECOMMENDED_SERVICES = [
  { icon: Sparkles, name: "Deep Cleaning",        desc: "Top-to-bottom restorative clean.",          path: "/services/deep-cleaning",  fromPrice: 249 },
  { icon: HomeIcon, name: "End of Lease Cleaning",desc: "Bond-back guaranteed for 7 days.",         path: "/services/end-of-lease",   fromPrice: 299 },
  { icon: Wand2,    name: "Carpet Cleaning",      desc: "Steam-clean carpets that look new.",       path: "/services/carpet",          fromPrice: 99  },
  { icon: BadgeCheck,name:"Window Cleaning",      desc: "Streak-free windows, inside and out.",     path: "/services/window-cleaning", fromPrice: 119 },
];

const TESTIMONIALS = [
  { name: "Sarah Thompson", suburb: "Rome",    text: "Absolutely exceptional service. Every corner spotless — the team treated my place like their own.", color: "#1F7A63" },
  { name: "Marco Ferretti", suburb: "Milan",   text: "Booked Friday night, cleaned Saturday morning. Quote was exactly what we paid. My new go-to.",         color: "#FFC857" },
  { name: "Emily Wilson",   suburb: "Florence",text: "Real estate agent was so impressed. Got my full bond back, no issues whatsoever — would book again.", color: "#8B5CF6" },
];

const FINAL_METRICS = [
  { icon: HomeIcon, value: "1,000+",   label: "Homes Cleaned" },
  { icon: Star,     value: "4.9 / 5",  label: "Rated by Clients" },
  { icon: Leaf,     value: "100%",     label: "Eco-Friendly" },
  { icon: Zap,      value: "30 min",   label: "Avg. Response" },
];

const CONFETTI = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 1.2,
  duration: 2.4 + Math.random() * 1.6,
  hue: ["#1F7A63", "#FFC857", "#10B981", "#FFE9A8"][i % 4],
  size: 6 + Math.random() * 6,
}));

const ThankYou = () => {
  const [searchParams] = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const source = searchParams.get("source") || "website";
  const type = searchParams.get("type") || "quote";
  const rawName = searchParams.get("name") || "";

  const displayName = useMemo(() => {
    if (!rawName) return "";
    const decoded = decodeURIComponent(rawName).trim().split(/\s+/)[0];
    return decoded.charAt(0).toUpperCase() + decoded.slice(1).toLowerCase();
  }, [rawName]);

  const isContact = type === "contact";
  const isBooking = type === "booking";

  const subline = isContact
    ? "Your message has been received. Our cleaning specialists will be in touch within 30 minutes."
    : isBooking
    ? "Your booking request is confirmed. We'll call within 30 minutes to lock in the details."
    : "Your request has been successfully received. Our cleaning specialists will contact you within 30 minutes.";

  const eyebrow = isContact ? "Message Received" : isBooking ? "Booking Confirmed" : "Quote Requested";

  // Header scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Testimonial auto-rotate
  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  // Conversion tracking (preserve existing analytics)
  useEffect(() => {
    if (typeof gtag !== "undefined") {
      gtag("event", "conversion_complete", {
        event_category: "conversion",
        event_label: source,
      });
    }
  }, [source]);

  return (
    <div className="min-h-screen overflow-x-hidden font-sans" style={{ background: "#F8FAF9" }}>
      <SEOHead
        title="Thank You — Italia Clean Cleaning"
        description="Thank you for your submission. Our team will be in touch shortly."
        noindex={true}
      />

      {/* ────────────────────────── HEADER ────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_18px_rgba(31,122,99,0.08)] border-b border-[rgba(31,122,99,0.08)] py-2.5"
            : "bg-transparent py-3 md:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Italia Clean Cleaning" className={`object-contain transition-all duration-300 ${scrolled ? "h-10 sm:h-12" : "h-12 sm:h-14"}`} />
          </Link>
          <Link
            to="/services"
            className={`hidden sm:inline-flex items-center gap-2 text-[0.85rem] font-semibold transition-colors ${
              scrolled ? "text-[#1F7A63] hover:text-[#0a1d35]" : "text-white hover:text-[#FFC857]"
            }`}
          >
            View Services <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ────────────────────────── HERO ──────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-4 pt-32 pb-20 overflow-hidden">
        {/* gradient mesh */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0B2341 0%, #1E7F63 55%, #0B2341 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 25% 25%, rgba(255,200,87,0.22) 0%, transparent 55%), radial-gradient(ellipse at 78% 75%, rgba(31,122,99,0.45) 0%, transparent 60%)",
          }}
        />
        {/* dot pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
            backgroundSize: "32px 32px, 40px 40px",
          }}
        />
        {/* floating blobs */}
        <div aria-hidden className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full blur-[150px] opacity-30" style={{ background: "#FFC857" }} />
        <div aria-hidden className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full blur-[150px] opacity-25" style={{ background: "#1E7F63" }} />
        <div aria-hidden className="hidden md:block absolute top-[16%] right-[8%] w-24 h-24 rounded-full border-[3px] opacity-20" style={{ borderColor: "#FFC857", animation: "tyFloat 7s ease-in-out infinite" }} />
        <div aria-hidden className="hidden md:block absolute bottom-[18%] left-[6%] w-16 h-16 rounded-[60%_40%_70%_30%] opacity-25" style={{ background: "#FFC857", animation: "tyFloat 9s ease-in-out infinite reverse" }} />

        {/* confetti */}
        <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
          {CONFETTI.map((c) => (
            <span
              key={c.id}
              className="absolute top-[-20px] block rounded-sm"
              style={{
                left: `${c.left}%`,
                width: c.size,
                height: c.size,
                background: c.hue,
                opacity: 0,
                animation: `tyConfetti ${c.duration}s linear ${c.delay}s forwards`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full max-w-3xl mx-auto text-center">
          {/* eyebrow */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{
              background: "rgba(255,200,87,0.18)",
              border: "1px solid rgba(255,200,87,0.4)",
              backdropFilter: "blur(10px)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#FFC857", animation: "tyPing 1.6s cubic-bezier(0,0,0.2,1) infinite" }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#FFC857" }} />
            </span>
            <span className="font-bold uppercase tracking-[0.18em]" style={{ fontSize: "0.72rem", color: "#FFC857" }}>{eyebrow}</span>
          </div>

          {/* animated check */}
          <div className="flex items-center justify-center mb-7" style={{ animation: "tyPop 0.6s ease-out both" }}>
            <div
              className="relative w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #1E7F63, #166B54)",
                boxShadow: "0 20px 50px rgba(31,122,99,0.45)",
              }}
            >
              <CheckCircle className="w-12 h-12 text-white" strokeWidth={2.4} />
              <span aria-hidden className="absolute inset-0 rounded-full" style={{ border: "2px solid rgba(255,200,87,0.6)", animation: "tyRing 2.4s ease-out infinite" }} />
            </div>
          </div>

          {/* headline */}
          <h1
            className="text-white mb-4 font-extrabold"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.1,
              textShadow: "0 2px 24px rgba(0,0,0,0.4)",
            }}
          >
            Thank You{displayName ? `, ` : "!"}
            {displayName && (
              <span
                style={{
                  background: "linear-gradient(120deg, #FFC857 0%, #FFE9A8 50%, #FFC857 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {displayName}!
              </span>
            )}
          </h1>

          <p
            className="mx-auto mb-7 max-w-xl"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "16px",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            {subline}
          </p>

          {/* response time + trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-9">
            {[
              { icon: Clock,  label: "Reply in 30 min" },
              { icon: Star,   label: "4.9★ rated" },
              { icon: Shield, label: "Fully insured" },
              { icon: Leaf,   label: "Eco-friendly" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Icon className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
                <span className="font-semibold text-white" style={{ fontSize: "0.78rem" }}>{label}</span>
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/services"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #FFC857, #E6A820)",
                color: "#0B2341",
                boxShadow: "0 12px 32px rgba(255,200,87,0.4)",
                fontSize: "0.9rem",
              }}
            >
              View Services <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/get-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "white",
                border: "1.5px solid rgba(255,255,255,0.3)",
                backdropFilter: "blur(10px)",
                fontSize: "0.9rem",
              }}
            >
              Book Another Service
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 font-semibold transition-colors px-2 py-2"
              style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem" }}
            >
              Back to Homepage
            </Link>
          </div>
        </div>

        {/* wave to next */}
        <div className="absolute bottom-[-1px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: 70, display: "block" }}>
            <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="#F8FAF9" />
          </svg>
        </div>
      </section>

      {/* ───────────────────── WHAT HAPPENS NEXT ──────────────────── */}
      <section className="relative py-20 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-14">
            <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#1F7A63" }}>What Happens Next</p>
            <h2 className="font-extrabold mb-3" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63", lineHeight: 1.2 }}>
              From submission to sparkle — in four steps
            </h2>
            <p className="text-[0.95rem] max-w-2xl mx-auto leading-relaxed" style={{ color: "#5a7090" }}>
              Estimated end-to-end time: <strong>same day</strong> for confirmations, <strong>under a week</strong> for most cleans.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {/* connecting dotted line on lg+ */}
            <div
              aria-hidden
              className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(31,122,99,0.35) 50%, transparent 50%)",
                backgroundSize: "10px 1px",
                backgroundRepeat: "repeat-x",
              }}
            />
            {TIMELINE.map((s, i) => (
              <div key={i} className="group relative bg-white rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 text-center"
                style={{ border: "1px solid rgba(31,122,99,0.08)", boxShadow: "0 6px 24px rgba(31,122,99,0.05)" }}
              >
                <div className="relative z-10 w-20 h-20 rounded-2xl mx-auto mb-4 flex flex-col items-center justify-center transition-transform duration-500 group-hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg, #1E7F63, #166B54)", boxShadow: "0 12px 32px rgba(31,122,99,0.25)" }}
                >
                  <s.icon className="w-7 h-7 text-white mb-0.5" />
                  <span className="font-bold tracking-wider" style={{ fontSize: "0.6rem", color: "#FFC857" }}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-bold mb-1.5" style={{ color: "#1F7A63", fontSize: "1rem", fontFamily: "'Montserrat', sans-serif" }}>{s.title}</h3>
                <p className="text-[0.85rem] leading-relaxed mb-3" style={{ color: "#5a7090" }}>{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-[0.7rem] font-bold rounded-full px-2.5 py-1"
                  style={{ background: "rgba(255,200,87,0.18)", color: "#E6A820" }}>
                  <Clock className="w-3 h-3" /> {s.eta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── TRUST & GUARANTEE ──────────────────── */}
      <section className="relative py-20 md:py-24 px-4" style={{ background: "#F0FAF6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#1F7A63" }}>Trust & Guarantee</p>
            <h2 className="font-extrabold" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63", lineHeight: 1.2 }}>
              Backed by every promise we make
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {TRUST.map(({ icon: Icon, title, desc, accent }) => (
              <div key={title} className="group relative bg-white/80 rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 overflow-hidden"
                style={{ border: "1px solid rgba(31,122,99,0.1)", backdropFilter: "blur(10px)", boxShadow: "0 4px 24px rgba(31,122,99,0.05)" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 24px 60px ${accent}22`; e.currentTarget.style.borderColor = `${accent}40`; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(31,122,99,0.05)"; e.currentTarget.style.borderColor = "rgba(31,122,99,0.1)"; }}
              >
                <div aria-hidden className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${accent}, ${accent}55)` }}
                />
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: `linear-gradient(135deg, ${accent}1c, ${accent}08)`, border: `1px solid ${accent}30` }}
                >
                  <Icon className="w-6 h-6" style={{ color: accent }} />
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#0B2341", fontSize: "1.05rem", fontFamily: "'Montserrat', sans-serif" }}>{title}</h3>
                <p className="text-[0.9rem] leading-relaxed" style={{ color: "#5a7090" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── QUICK SUPPORT ───────────────────────── */}
      <section className="relative py-20 md:py-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          {/* Left — illustration card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-[28px] p-8 overflow-hidden"
              style={{ background: "linear-gradient(160deg, #1E7F63 0%, #0B2341 100%)", boxShadow: "0 30px 80px rgba(11,35,65,0.3)", minHeight: 320 }}
            >
              <div aria-hidden className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)",
                  backgroundSize: "30px 30px, 38px 38px",
                }}
              />
              <div aria-hidden className="absolute -bottom-20 -right-12 w-64 h-64 rounded-full blur-3xl opacity-30" style={{ background: "#FFC857" }} />

              <div className="relative">
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5"
                  style={{ background: "rgba(34,197,94,0.18)", border: "1px solid rgba(34,197,94,0.4)" }}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#22C55E", animation: "tyPing 1.4s cubic-bezier(0,0,0.2,1) infinite" }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#22C55E" }} />
                  </span>
                  <span className="text-[0.72rem] font-bold uppercase tracking-wider" style={{ color: "#86EFAC" }}>Online now</span>
                </div>

                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(255,200,87,0.18)", border: "1px solid rgba(255,200,87,0.4)" }}
                >
                  <Mail className="w-9 h-9" style={{ color: "#FFC857" }} />
                </div>
                <h3 className="font-extrabold text-white mb-2" style={{ fontSize: "1.5rem", fontFamily: "'Montserrat', sans-serif" }}>
                  Real people, no call centres.
                </h3>
                <p className="text-[0.95rem] leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
                  Replies usually within an hour during business hours. Our local Italian team will follow up directly.
                </p>
              </div>
            </div>
          </div>

          {/* Right — copy + actions */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#1F7A63" }}>Quick Support</p>
            <h2 className="font-extrabold mb-4" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63", lineHeight: 1.2 }}>
              Need immediate assistance?
            </h2>
            <p className="mb-6" style={{ fontFamily: "'Roboto', sans-serif", fontSize: "16px", lineHeight: 1.55, color: "#5a7090" }}>
              We're here whenever you need us. Reply to your confirmation email or drop us a fresh message — we respond fast.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              <div className="rounded-2xl p-5 flex items-start gap-3" style={{ background: "white", border: "1px solid rgba(31,122,99,0.12)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(31,122,99,0.08)" }}>
                  <Clock className="w-5 h-5" style={{ color: "#1F7A63" }} />
                </div>
                <div>
                  <div className="font-bold text-[0.92rem] mb-0.5" style={{ color: "#0B2341" }}>Business hours</div>
                  <div className="text-[0.82rem] leading-snug" style={{ color: "#5a7090" }}>Mon–Fri 7am–7pm · Sat 8am–5pm</div>
                </div>
              </div>
              <div className="rounded-2xl p-5 flex items-start gap-3" style={{ background: "white", border: "1px solid rgba(31,122,99,0.12)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,200,87,0.18)" }}>
                  <Zap className="w-5 h-5" style={{ color: "#E6A820" }} />
                </div>
                <div>
                  <div className="font-bold text-[0.92rem] mb-0.5" style={{ color: "#0B2341" }}>Emergency support</div>
                  <div className="text-[0.82rem] leading-snug" style={{ color: "#5a7090" }}>Same-day cleans subject to availability</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, #1E7F63, #166B54)",
                  color: "white",
                  boxShadow: "0 12px 32px rgba(31,122,99,0.35)",
                  fontSize: "0.9rem",
                }}
              >
                <Mail className="w-4 h-4" />
                Email Us
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "white",
                  color: "#1F7A63",
                  border: "1.5px solid rgba(31,122,99,0.25)",
                  boxShadow: "0 2px 12px rgba(31,122,99,0.08)",
                  fontSize: "0.9rem",
                }}
              >
                <Send className="w-4 h-4" />
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── SERVICE RECOMMENDATIONS ────────────── */}
      <section className="relative py-20 md:py-24 px-4" style={{ background: "#F0FAF6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#1F7A63" }}>Popular Services</p>
            <h2 className="font-extrabold mb-3" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63", lineHeight: 1.2 }}>
              Loved by 5,000+ Italian homes
            </h2>
            <p className="text-[0.95rem] max-w-2xl mx-auto leading-relaxed" style={{ color: "#5a7090" }}>
              While you're here — explore our most-booked services. Same care, same crew, same guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {RECOMMENDED_SERVICES.map((s) => (
              <Link
                key={s.name}
                to={s.path}
                className="group bg-white rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2"
                style={{ border: "1px solid rgba(31,122,99,0.08)", boxShadow: "0 6px 24px rgba(31,122,99,0.05)" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 24px 60px rgba(31,122,99,0.18)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 6px 24px rgba(31,122,99,0.05)"; }}
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: "linear-gradient(135deg, rgba(31,122,99,0.12), rgba(255,200,87,0.16))", border: "1px solid rgba(31,122,99,0.18)" }}
                >
                  <s.icon className="w-6 h-6" style={{ color: "#1F7A63" }} />
                </div>
                <h3 className="font-bold mb-1" style={{ color: "#0B2341", fontSize: "1.05rem", fontFamily: "'Montserrat', sans-serif" }}>{s.name}</h3>
                <p className="text-[0.85rem] leading-relaxed mb-4" style={{ color: "#5a7090" }}>{s.desc}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[0.65rem] font-semibold uppercase tracking-wider" style={{ color: "#5a7090" }}>From</div>
                    <div className="font-extrabold leading-none" style={{ color: "#1F7A63", fontSize: "1.3rem", fontFamily: "'Montserrat', sans-serif" }}>${s.fromPrice}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[0.78rem] font-bold transition-all duration-300 group-hover:gap-2" style={{ color: "#1F7A63" }}>
                    Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── TESTIMONIAL SLIDER ───────────────────── */}
      <section className="relative py-20 md:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5" style={{ color: "#FFC857", fill: "#FFC857" }} />)}
              <span className="ml-2 font-bold" style={{ color: "#1F7A63", fontSize: "1rem" }}>4.9 / 5</span>
              <span className="ml-2 text-[0.85rem]" style={{ color: "#5a7090" }}>· 1,500+ reviews</span>
            </div>
            <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-2" style={{ color: "#1F7A63" }}>Customer Stories</p>
          </div>

          <div className="relative rounded-[28px] p-8 md:p-10 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, white 0%, #F0FAF6 100%)",
              border: "1px solid rgba(31,122,99,0.12)",
              boxShadow: "0 20px 60px rgba(31,122,99,0.08)",
              minHeight: 240,
            }}
          >
            <div aria-hidden className="absolute top-6 right-6 opacity-30">
              <Quote className="w-14 h-14" style={{ color: "#FFC857", transform: "scaleX(-1)" }} />
            </div>

            {TESTIMONIALS.map((r, i) => (
              <div
                key={r.name}
                className="absolute inset-0 p-8 md:p-10 flex flex-col justify-center transition-opacity duration-700"
                style={{ opacity: i === testimonialIdx ? 1 : 0, pointerEvents: i === testimonialIdx ? "auto" : "none" }}
              >
                <p className="text-[1.05rem] leading-[1.7] mb-6" style={{ color: "#0B2341" }}>"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-white shadow-md"
                    style={{ background: r.color }}
                  >
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[0.95rem]" style={{ color: "#0B2341" }}>{r.name}</div>
                    <div className="flex items-center gap-1.5 text-[0.78rem]" style={{ color: "#5a7090" }}>
                      <MapPin className="w-3 h-3" />{r.suburb}, Italy
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setTestimonialIdx(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === testimonialIdx ? 28 : 8,
                  height: 8,
                  background: i === testimonialIdx ? "#1F7A63" : "rgba(31,122,99,0.25)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── FINAL CTA ──────────────────────────── */}
      <section
        className="relative py-24 md:py-28 px-4 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B2341 0%, #1E7F63 60%, #0B2341 130%)" }}
      >
        <div aria-hidden className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-[150px] opacity-25" style={{ background: "#FFC857" }} />
        <div aria-hidden className="absolute -bottom-32 -left-32 w-[450px] h-[450px] rounded-full blur-[150px] opacity-20" style={{ background: "#FFC857" }} />
        <div aria-hidden className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
            backgroundSize: "32px 32px, 40px 40px",
          }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(255,200,87,0.18)", border: "1px solid rgba(255,200,87,0.4)", backdropFilter: "blur(10px)" }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
            <span className="font-bold uppercase tracking-[0.18em]" style={{ fontSize: "0.72rem", color: "#FFC857" }}>Spotless Awaits</span>
          </div>

          <h2 className="font-extrabold text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", lineHeight: 1.15 }}
          >
            Ready for a{" "}
            <span style={{
              background: "linear-gradient(120deg, #FFC857 0%, #FFE9A8 50%, #FFC857 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              spotless home?
            </span>
          </h2>

          <p className="mx-auto mb-9 max-w-xl"
            style={{ fontFamily: "'Roboto', sans-serif", fontSize: "16px", lineHeight: 1.55, color: "rgba(255,255,255,0.78)" }}
          >
            Join thousands of Italian homes who trust Italia Clean for a fresh start, every single time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Link
              to="/get-quote"
              className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #FFC857, #E6A820)",
                color: "#0B2341",
                boxShadow: "0 14px 36px rgba(255,200,87,0.45)",
                fontSize: "0.9rem",
              }}
            >
              Get Free Quote <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "white",
                border: "1.5px solid rgba(255,255,255,0.3)",
                backdropFilter: "blur(10px)",
                fontSize: "0.9rem",
              }}
            >
              Browse Services
            </Link>
          </div>

          {/* metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {FINAL_METRICS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl px-4 py-5 flex flex-col items-center justify-center"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}
              >
                <Icon className="w-5 h-5 mb-2" style={{ color: "#FFC857" }} />
                <div className="font-extrabold text-white mb-0.5" style={{ fontSize: "1.05rem", fontFamily: "'Montserrat', sans-serif" }}>{value}</div>
                <div className="font-semibold uppercase tracking-wider" style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.7)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── COMPACT FOOTER ───────────────────── */}
      <footer className="px-4 sm:px-6 lg:px-8 py-10" style={{ background: "#0B2341" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            {/* Brand + email signup */}
            <div>
              <Link to="/" className="inline-block mb-3">
                <img src={logo} alt="Italia Clean Cleaning" className="h-10 sm:h-12 object-contain" />
              </Link>
              <p className="text-[0.85rem] leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)", maxWidth: 320 }}>
                Italy's trusted professional cleaning team. Eco-friendly, fully insured, satisfaction guaranteed.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2 max-w-sm rounded-full p-1"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <input
                  type="email"
                  placeholder="Get cleaning tips by email"
                  className="flex-1 bg-transparent outline-none px-4 py-2 text-[0.85rem] text-white placeholder-white/40"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="rounded-full p-2 transition-transform hover:scale-105"
                  style={{ background: "#FFC857", color: "#0B2341" }}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Links + contact */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[0.72rem] font-bold uppercase tracking-wider mb-4" style={{ color: "#FFC857" }}>Explore</h4>
                {[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map(({ label, href }) => (
                  <Link key={label} to={href} className="block text-[0.85rem] mb-2 transition-colors hover:text-[#FFC857]" style={{ color: "rgba(255,255,255,0.65)" }}>
                    {label}
                  </Link>
                ))}
              </div>
              <div>
                <h4 className="text-[0.72rem] font-bold uppercase tracking-wider mb-4" style={{ color: "#FFC857" }}>Get in touch</h4>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-[0.85rem] mb-2 transition-colors hover:text-[#FFC857]" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <Mail className="w-3.5 h-3.5" /> {EMAIL}
                </a>
                <div className="flex items-center gap-2 text-[0.85rem] mb-2" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <Clock className="w-3.5 h-3.5" /> Mon–Sun · 7am–7pm
                </div>
                <div className="flex items-center gap-2 text-[0.85rem]" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <MapPin className="w-3.5 h-3.5" /> Italy · all major cities
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="text-[0.75rem]" style={{ color: "rgba(255,255,255,0.45)" }}>
              © {new Date().getFullYear()} Italia Clean Cleaning. All rights reserved.
            </p>
            <div className="flex gap-5">
              <Link to="/privacy-policy" className="text-[0.75rem] transition-colors hover:text-[#FFC857]" style={{ color: "rgba(255,255,255,0.45)" }}>Privacy</Link>
              <Link to="/terms-of-service" className="text-[0.75rem] transition-colors hover:text-[#FFC857]" style={{ color: "rgba(255,255,255,0.45)" }}>Terms</Link>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes tyFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-12px) rotate(4deg); }
        }
        @keyframes tyPing {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes tyRing {
          0%   { transform: scale(1);    opacity: 0.7; }
          80%  { transform: scale(1.45); opacity: 0;   }
          100% { transform: scale(1.45); opacity: 0;   }
        }
        @keyframes tyPop {
          0%   { opacity: 0; transform: scale(0.6); }
          60%  { opacity: 1; transform: scale(1.08); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes tyConfetti {
          0%   { opacity: 0;   transform: translate3d(0, -20px, 0) rotate(0deg); }
          10%  { opacity: 1; }
          100% { opacity: 0;   transform: translate3d(40px, 720px, 0) rotate(720deg); }
        }
      `}</style>
    </div>
  );
};

export default ThankYou;
