import { useMemo, useState } from "react";
import ContactForm from "@/components/ContactForm";
import { SEOHead } from "@/components/SEOHead";
import {
  Mail, Clock, Star, MapPin, Search,
  Shield, Leaf, Sparkles, ArrowRight, Zap, Quote, Send, FileText,
} from "lucide-react";
import { LeafBtn, WaveDown, WaveUp, SectionHeading } from "@/components/ui/brand";
import { contactPage, localBusiness, organization, breadcrumbList } from "@/lib/schemas";

const EMAIL = "italiacleann@gmail.com";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    value: EMAIL,
    description: "The fastest way to reach us — replies usually within an hour during business hours.",
    cta: "Send an email",
    href: `mailto:${EMAIL}`,
    accent: "#1F7A63",
    soft: "rgba(31,122,99,0.08)",
  },
  {
    icon: FileText,
    title: "Get a Quote",
    value: "60-second instant pricing",
    description: "Tell us your space, get a fixed price right away — no commitment, no hassle.",
    cta: "Start your quote",
    href: "/get-quote",
    accent: "#FFC857",
    soft: "rgba(255,200,87,0.16)",
  },
  {
    icon: Send,
    title: "Send a Message",
    value: "Use the form below",
    description: "Have a longer request or special requirements? Drop the details in the form.",
    cta: "Open the form",
    href: "#contact-form",
    accent: "#1F7A63",
    soft: "rgba(31,122,99,0.08)",
  },
];

const heroBadges = [
  { icon: Star, label: "5-Star Rated" },
  { icon: Zap, label: "Fast Response" },
  { icon: Shield, label: "Trusted Local Team" },
];

const trustSidebar = {
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 7:00 PM" },
    { day: "Saturday", time: "8:00 AM – 5:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  promises: [
    { icon: Clock, title: "1-hour replies", desc: "During business hours, weekdays" },
    { icon: Zap, title: "Same-day service", desc: "Subject to availability" },
    { icon: Shield, title: "Fully insured", desc: "Public liability cover on every job" },
    { icon: Leaf, title: "Eco-safe products", desc: "Safe for kids, pets and allergies" },
  ],
};

const finalTrust = [
  { icon: Sparkles, value: "1,000+", label: "Homes cleaned" },
  { icon: Zap, value: "60s", label: "Instant quote" },
  { icon: Leaf, value: "100%", label: "Eco-friendly" },
];

const suburbs = [
  "Rome", "Milan", "Florence", "Venice", "Naples", "Turin",
  "Bologna", "Padua", "Verona", "Genoa", "Pisa", "Siena",
  "Modena", "Parma", "Trieste", "Bergamo", "Brescia", "Lucca",
  "Ravenna", "Ferrara", "Mantua", "Trento", "Palermo", "Catania",
];

const Contact = () => {
  const [query, setQuery] = useState("");

  const filteredSuburbs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return suburbs;
    return suburbs.filter((s) => s.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Contact Italia Clean Cleaning Italy | Book Your Service Today"
        description="Get in touch with Italia Clean Cleaning. Italy's trusted team for home and commercial cleaning. Email italiacleann@gmail.com or request a free quote online."
        canonical="https://www.freshpluscleaning.com.au/contact"
        type="website"
        schema={[
          contactPage({
            name: "Contact Italia Clean Cleaning",
            url: "/contact",
            description: "Reach our local Italian team — replies within 1 hour during business hours.",
            breadcrumbs: [
              { name: "Home", url: "/" },
              { name: "Contact", url: "/contact" },
            ],
          }),
          localBusiness(),
          organization(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Contact", url: "/contact" },
          ]),
        ]}
      />

      {/* ── 1. HERO — split layout ─────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-28 md:pt-32 pb-20 md:pb-28 px-4 bg-cover bg-center"
        style={{ backgroundImage: "url('/contact-hero.webp')" }}
      >
        {/* Soft gradient backdrop */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0.1) 100%)",
          }}
        />
        {/* Decorative blurs */}
        <div
          aria-hidden
          className="absolute -top-32 -right-24 w-[480px] h-[480px] rounded-full blur-[140px] opacity-[0.18]"
          style={{ background: "#1F7A63" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full blur-[140px] opacity-[0.16]"
          style={{ background: "#FFC857" }}
        />
        {/* Floating circles */}
        <div
          aria-hidden
          className="hidden md:block absolute top-[18%] right-[8%] w-20 h-20 rounded-full"
          style={{
            border: "2px solid rgba(31,122,99,0.18)",
            animation: "iclFloat 7s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden
          className="hidden md:block absolute bottom-[18%] left-[10%] w-12 h-12 rounded-full opacity-30"
          style={{
            background: "#FFC857",
            animation: "iclFloat 9s ease-in-out infinite reverse",
          }}
        />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT — copy + CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-[0.72rem] font-bold uppercase tracking-[0.18em]"
              style={{
                background: "rgba(31,122,99,0.08)",
                border: "1px solid rgba(31,122,99,0.2)",
                color: "#1F7A63",
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Get In Touch
            </div>

            <h1
              className="font-extrabold mb-5"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(2rem, 3.5vw, 2.6rem)",
                lineHeight: 1.2,
                color: "#1F7A63",
              }}
            >
              Let's Make Your Space{" "}
              <span
                style={{
                  background: "linear-gradient(120deg, #FFC857 0%, #E6A820 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sparkle
              </span>
            </h1>

            <p
              className="mb-8 max-w-xl mx-auto lg:mx-0"
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: 1.5,
                color: "#5a7090",
              }}
            >
              Tell us about your home or office and we'll get back to you within an hour.
              Honest pricing, friendly Italian-speaking team, and a 100% satisfaction guarantee
              on every clean.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-3 mb-8">
              <LeafBtn href="/get-quote" size="lg" color="green">
                Get Free Quote
                <ArrowRight className="w-4 h-4" />
              </LeafBtn>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 font-bold rounded-full px-7 py-3.5 text-[0.92rem] transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "white",
                  color: "#1F7A63",
                  border: "1.5px solid rgba(31,122,99,0.25)",
                  boxShadow: "0 2px 12px rgba(31,122,99,0.08)",
                }}
              >
                <Mail className="w-4 h-4" />
                Email us
              </a>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {heroBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5"
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(31,122,99,0.12)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: "#FFC857", fill: "#FFC857" }} />
                  <span
                    className="font-semibold"
                    style={{ fontSize: "0.78rem", color: "#1F7A63" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — premium glass card */}
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-md mx-auto">
              {/* Floating stat — top right */}
              <div
                className="absolute -top-6 -right-3 z-20 rounded-2xl px-4 py-3 flex items-center gap-3"
                style={{
                  background: "white",
                  boxShadow: "0 12px 40px rgba(31,122,99,0.18)",
                  animation: "iclFloat 6s ease-in-out infinite",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,200,87,0.18)" }}
                >
                  <Star className="w-5 h-5" style={{ color: "#FFC857", fill: "#FFC857" }} />
                </div>
                <div>
                  <div className="font-extrabold leading-none" style={{ color: "#1F7A63", fontSize: "1.15rem" }}>
                    4.9 / 5
                  </div>
                  <div className="text-[0.7rem] font-medium" style={{ color: "#5a7090" }}>
                    1,500+ reviews
                  </div>
                </div>
              </div>

              {/* Floating stat — bottom left */}
              <div
                className="absolute -bottom-5 -left-4 z-20 rounded-2xl px-4 py-3 flex items-center gap-3"
                style={{
                  background: "white",
                  boxShadow: "0 12px 40px rgba(31,122,99,0.18)",
                  animation: "iclFloat 8s ease-in-out infinite reverse",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(31,122,99,0.1)" }}
                >
                  <Clock className="w-5 h-5" style={{ color: "#1F7A63" }} />
                </div>
                <div>
                  <div className="font-extrabold leading-none" style={{ color: "#1F7A63", fontSize: "1.05rem" }}>
                    &lt; 1 hour
                  </div>
                  <div className="text-[0.7rem] font-medium" style={{ color: "#5a7090" }}>
                    Reply time
                  </div>
                </div>
              </div>

              {/* Big card */}
              <div
                className="relative rounded-[28px] p-8 overflow-hidden"
                style={{
                  background: "linear-gradient(160deg, #1F7A63 0%, #166B54 100%)",
                  boxShadow: "0 30px 80px rgba(31,122,99,0.35)",
                }}
              >
                {/* subtle pattern */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, white 1.5px, transparent 1.5px), radial-gradient(circle at 80% 60%, white 1.5px, transparent 1.5px)",
                    backgroundSize: "32px 32px, 40px 40px",
                  }}
                />
                <div
                  aria-hidden
                  className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: "#FFC857" }}
                />

                <div className="relative">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5"
                    style={{
                      background: "rgba(255,200,87,0.18)",
                      border: "1px solid rgba(255,200,87,0.4)",
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: "#FFC857" }} />
                    <span className="text-[0.72rem] font-bold tracking-wider uppercase" style={{ color: "#FFC857" }}>
                      Online now
                    </span>
                  </div>

                  <h3
                    className="font-extrabold text-white mb-3 leading-tight"
                    style={{ fontSize: "1.5rem", fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Friendly support, <br /> the Italian way.
                  </h3>
                  <p
                    className="text-[0.95rem] leading-[1.7] mb-6"
                    style={{ color: "rgba(255,255,255,0.78)" }}
                  >
                    Real people, no call centres. Send us an email or use the form below — we'll
                    take it from there.
                  </p>

                  <div className="space-y-3">
                    {[
                      { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                      { icon: FileText, label: "Quote", value: "Get instant pricing", href: "/get-quote" },
                      { icon: Send, label: "Form", value: "Send us a message", href: "#contact-form" },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <a
                        key={label}
                        href={href}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 hover:translate-x-1"
                        style={{
                          background: "rgba(255,255,255,0.08)",
                          border: "1px solid rgba(255,255,255,0.15)",
                        }}
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: "rgba(255,200,87,0.18)" }}
                        >
                          <Icon className="w-4 h-4" style={{ color: "#FFC857" }} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[0.7rem] font-bold uppercase tracking-wider" style={{ color: "rgba(255,200,87,0.9)" }}>
                            {label}
                          </div>
                          <div className="text-white text-[0.88rem] font-semibold truncate">
                            {value}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.5)" }} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CONTACT METHODS ─────────────────────────────────── */}
      <section className="py-24 md:py-28 px-4 relative overflow-hidden" style={{ background: "#F0FAF6" }}>
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading
            label="Reach Us"
            title="Three Ways to Get in Touch"
            subtitle="Pick whatever's easiest. Every channel goes straight to a real person on our team — no chatbots, no menus."
          />

          <div className="grid md:grid-cols-3 gap-6 lg:gap-7">
            {contactMethods.map(({ icon: Icon, title, value, description, cta, href, accent, soft }, i) => (
              <a
                key={i}
                href={href}
                className="group relative bg-white rounded-3xl p-8 flex flex-col transition-all duration-500 hover:-translate-y-2"
                style={{
                  border: "1px solid rgba(31,122,99,0.08)",
                  boxShadow: "0 4px 20px rgba(31,122,99,0.05)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 24px 60px ${accent}22`;
                  e.currentTarget.style.borderColor = `${accent}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(31,122,99,0.05)";
                  e.currentTarget.style.borderColor = "rgba(31,122,99,0.08)";
                }}
              >
                <div
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }}
                />

                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    background: `linear-gradient(135deg, ${soft}, ${accent}22)`,
                    border: `1px solid ${accent}33`,
                  }}
                >
                  <Icon className="w-7 h-7" style={{ color: accent }} />
                </div>

                <h3
                  className="font-extrabold mb-2"
                  style={{
                    fontSize: "1.35rem",
                    color: "#1F7A63",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="font-semibold mb-3 break-words"
                  style={{ color: accent, fontSize: "0.92rem" }}
                >
                  {value}
                </p>
                <p
                  className="text-[0.92rem] leading-[1.65] mb-6 flex-1"
                  style={{ color: "#5a7090" }}
                >
                  {description}
                </p>

                <div
                  className="inline-flex items-center gap-2 font-bold text-[0.85rem] transition-all duration-300 group-hover:gap-3"
                  style={{ color: "#1F7A63" }}
                >
                  {cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. SERVICE AREAS ──────────────────────────────────── */}
      <section className="py-24 md:py-28 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading
            label="Service Areas"
            title="Professional Cleaning Across Italy"
            subtitle="From Rome to Milan to the smaller towns in between — our local teams cover all major Italian cities."
          />

          <div
            className="rounded-[28px] p-6 md:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            style={{
              background:
                "linear-gradient(135deg, #F0FAF6 0%, #FFFFFF 50%, #FFF3D6 120%)",
              border: "1px solid rgba(31,122,99,0.1)",
              boxShadow: "0 8px 40px rgba(31,122,99,0.05)",
            }}
          >
            {/* Suburbs */}
            <div className="lg:col-span-8">
              {/* Search bar */}
              <div className="relative mb-6 max-w-md">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "#5a7090" }}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search your city…"
                  className="w-full rounded-full pl-11 pr-4 py-3 text-[0.92rem] outline-none transition-all duration-300"
                  style={{
                    background: "white",
                    border: "1.5px solid rgba(31,122,99,0.15)",
                    color: "#1F7A63",
                    boxShadow: "0 2px 12px rgba(31,122,99,0.05)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#1F7A63";
                    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(31,122,99,0.12)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(31,122,99,0.15)";
                    e.currentTarget.style.boxShadow = "0 2px 12px rgba(31,122,99,0.05)";
                  }}
                />
              </div>

              {filteredSuburbs.length === 0 ? (
                <div
                  className="rounded-2xl p-6 text-center text-[0.92rem]"
                  style={{
                    background: "white",
                    color: "#5a7090",
                    border: "1px dashed rgba(31,122,99,0.25)",
                  }}
                >
                  No matches — but we likely service your area too.{" "}
                  <a href={`mailto:${EMAIL}`} className="font-bold" style={{ color: "#1F7A63" }}>
                    Email us
                  </a>
                  .
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {filteredSuburbs.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                      style={{
                        background: "white",
                        border: "1px solid rgba(31,122,99,0.15)",
                        color: "#1F7A63",
                        fontSize: "0.85rem",
                        boxShadow: "0 1px 4px rgba(31,122,99,0.04)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#1F7A63";
                        e.currentTarget.style.color = "white";
                        e.currentTarget.style.borderColor = "#1F7A63";
                        e.currentTarget.style.boxShadow = "0 4px 16px rgba(31,122,99,0.25)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "white";
                        e.currentTarget.style.color = "#1F7A63";
                        e.currentTarget.style.borderColor = "rgba(31,122,99,0.15)";
                        e.currentTarget.style.boxShadow = "0 1px 4px rgba(31,122,99,0.04)";
                      }}
                    >
                      <MapPin className="w-3 h-3" />
                      {city}
                    </span>
                  ))}
                </div>
              )}

              <p
                className="mt-6 text-[0.85rem]"
                style={{ color: "#5a7090" }}
              >
                Don't see your city? <a href={`mailto:${EMAIL}`} className="font-bold underline" style={{ color: "#1F7A63" }}>Email us</a> — we likely service your area too.
              </p>
            </div>

            {/* Map illustration */}
            <div className="lg:col-span-4">
              <div
                className="relative rounded-2xl p-6 h-full overflow-hidden"
                style={{
                  background: "linear-gradient(160deg, #1F7A63 0%, #166B54 100%)",
                  boxShadow: "0 20px 50px rgba(31,122,99,0.25)",
                  minHeight: 240,
                }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.1]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
                    backgroundSize: "28px 28px, 36px 36px",
                  }}
                />

                <svg
                  className="absolute inset-0 w-full h-full opacity-95"
                  viewBox="0 0 200 200"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden
                >
                  <path
                    d="M30,30 Q60,50 50,80 Q40,110 70,130 Q100,150 90,180"
                    stroke="rgba(255,200,87,0.4)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    fill="none"
                  />
                  {[
                    { cx: 50, cy: 60, r: 4 },
                    { cx: 90, cy: 90, r: 5 },
                    { cx: 130, cy: 70, r: 4 },
                    { cx: 70, cy: 130, r: 4 },
                    { cx: 150, cy: 140, r: 5 },
                    { cx: 110, cy: 165, r: 4 },
                  ].map((p, i) => (
                    <g key={i}>
                      <circle cx={p.cx} cy={p.cy} r={p.r + 8} fill="rgba(255,200,87,0.15)" />
                      <circle cx={p.cx} cy={p.cy} r={p.r} fill="#FFC857" />
                    </g>
                  ))}
                </svg>

                <div className="relative">
                  <MapPin className="w-8 h-8 mb-3" style={{ color: "#FFC857" }} />
                  <div
                    className="font-extrabold text-white mb-1"
                    style={{ fontSize: "1.6rem", fontFamily: "'Montserrat', sans-serif" }}
                  >
                    20+
                  </div>
                  <div className="text-white text-[0.95rem] font-semibold">Cities covered</div>
                  <div
                    className="mt-2 text-[0.82rem] leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    Major metros and surrounding suburbs across Italy.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CONTACT FORM — two columns ─────────────────────── */}
      <WaveDown from="white" to="#1F7A63" />
      <section
        id="contact-form"
        className="relative py-24 md:py-28 px-4 overflow-hidden scroll-mt-24"
        style={{ background: "#1F7A63" }}
      >
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-25"
          style={{ background: "#FFC857" }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[140px] opacity-20"
          style={{ background: "#0a1d35" }}
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-16">
            <p
              className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "rgba(255,200,87,0.95)" }}
            >
              Send a Message
            </p>
            <h2
              className="font-extrabold text-white mb-4 leading-tight"
              style={{
                fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              Tell us about your space
            </h2>
            <p
              className="max-w-2xl mx-auto text-[1.02rem] leading-relaxed"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Fill the form and we'll reply within 1 hour during business hours — usually a lot
              faster.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Form card */}
            <div className="lg:col-span-7">
              <div
                className="rounded-[28px] p-7 md:p-10"
                style={{
                  background: "white",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
                }}
              >
                <ContactForm />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-5 flex flex-col gap-5">
              {/* Hours */}
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(255,200,87,0.18)" }}
                  >
                    <Clock className="w-5 h-5" style={{ color: "#FFC857" }} />
                  </div>
                  <h3
                    className="font-bold text-white"
                    style={{ fontSize: "1.05rem", fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Business hours
                  </h3>
                </div>
                <ul className="space-y-2">
                  {trustSidebar.hours.map((row, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between text-[0.88rem] py-1"
                      style={{ color: "rgba(255,255,255,0.85)" }}
                    >
                      <span className="font-semibold">{row.day}</span>
                      <span style={{ color: "rgba(255,255,255,0.65)" }}>{row.time}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-4 rounded-xl p-3 flex items-center gap-2.5 text-[0.8rem]"
                  style={{
                    background: "rgba(255,200,87,0.12)",
                    border: "1px solid rgba(255,200,87,0.3)",
                    color: "#FFC857",
                  }}
                >
                  <Zap className="w-4 h-4 flex-shrink-0" />
                  <span className="font-semibold">Need it sooner? Mark "urgent" in the form — we'll prioritise.</span>
                </div>
              </div>

              {/* Promises grid */}
              <div className="grid grid-cols-2 gap-3">
                {trustSidebar.promises.map(({ icon: Icon, title, desc }, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-4"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                      style={{ background: "rgba(255,200,87,0.16)" }}
                    >
                      <Icon className="w-4 h-4" style={{ color: "#FFC857" }} />
                    </div>
                    <div className="font-bold text-white text-[0.88rem] mb-0.5">
                      {title}
                    </div>
                    <div className="text-[0.76rem] leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini testimonial */}
              <div
                className="relative rounded-2xl p-6 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,200,87,0.18) 0%, rgba(255,255,255,0.07) 100%)",
                  border: "1px solid rgba(255,200,87,0.3)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Quote
                  className="absolute top-3 right-4 w-10 h-10 -scale-x-100"
                  style={{ color: "rgba(255,200,87,0.25)" }}
                />
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5" style={{ color: "#FFC857", fill: "#FFC857" }} />
                  ))}
                </div>
                <p
                  className="text-[0.92rem] leading-[1.65] text-white mb-4"
                >
                  "Booked Friday night, cleaned Saturday morning. Quote was exactly what we paid.
                  My new go-to."
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-[0.85rem]"
                    style={{ background: "#FFC857", color: "#1F7A63" }}
                  >
                    G
                  </div>
                  <div>
                    <div className="font-semibold text-white text-[0.85rem]">Giulia R.</div>
                    <div className="text-[0.72rem]" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Milan • Verified customer
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <WaveUp from="#1F7A63" to="white" />

      {/* ── 5. FINAL CTA ──────────────────────────────────────── */}
      <section className="py-24 md:py-28 px-4 bg-white relative overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[120px] opacity-[0.18]"
          style={{ background: "#1F7A63" }}
        />
        <div
          aria-hidden
          className="absolute bottom-10 right-10 w-72 h-72 rounded-full blur-[120px] opacity-[0.12]"
          style={{ background: "#FFC857" }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{
              background: "rgba(255,200,87,0.15)",
              border: "1px solid rgba(255,200,87,0.4)",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#E6A820" }} />
            <span
              className="font-bold uppercase tracking-[0.18em]"
              style={{ fontSize: "0.72rem", color: "#E6A820" }}
            >
              Ready When You Are
            </span>
          </div>

          <h2
            className="font-extrabold mb-5 leading-[1.05]"
            style={{
              fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
              color: "#1F7A63",
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: "-0.015em",
            }}
          >
            Book your clean today —{" "}
            <span
              style={{
                background: "linear-gradient(120deg, #FFC857 0%, #E6A820 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              get a quote in 60 seconds.
            </span>
          </h2>

          <p
            className="mx-auto mb-10 text-[1.05rem] leading-relaxed max-w-xl"
            style={{ color: "#5a7090" }}
          >
            No phone tag. No hidden fees. Just a fair, fixed price and a sparkling result.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <LeafBtn href="/get-quote" size="lg" color="green">
              See Instant Pricing
              <ArrowRight className="w-4 h-4" />
            </LeafBtn>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 font-bold rounded-full px-7 py-3.5 text-[0.92rem] transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "white",
                color: "#1F7A63",
                border: "1.5px solid rgba(31,122,99,0.25)",
                boxShadow: "0 2px 12px rgba(31,122,99,0.08)",
              }}
            >
              <Mail className="w-4 h-4" />
              Email us
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto">
            {finalTrust.map(({ icon: Icon, value, label }, i) => (
              <div
                key={i}
                className="rounded-2xl px-3 py-5 sm:p-6"
                style={{
                  background: "white",
                  border: "1px solid rgba(31,122,99,0.1)",
                  boxShadow: "0 2px 14px rgba(31,122,99,0.05)",
                }}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: "#FFC857" }} />
                <div
                  className="font-extrabold leading-none mb-1"
                  style={{
                    fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                    color: "#1F7A63",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {value}
                </div>
                <div
                  className="font-semibold uppercase tracking-wider"
                  style={{ fontSize: "0.62rem", color: "#5a7090" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes iclFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%       { transform: translateY(-10px) rotate(2deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-12px) rotate(4deg); }
        }
      `}</style>
    </div>
  );
};

export default Contact;
