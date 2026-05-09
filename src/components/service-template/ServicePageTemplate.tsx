import {
  CheckCircle, Star, MapPin, Quote, ChevronRight,
  Shield, Clock, Award, Leaf, Users, Phone,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { LeafBtn, SectionHeading } from "@/components/ui/brand";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import GetInTouchSection from "@/components/home/GetInTouchSection";
import type { ServicePageConfig } from "./serviceConfigs";
import {
  servicePageBundle, breadcrumbList, organization,
} from "@/lib/schemas";

// ── Shared data ────────────────────────────────────────────────────────────────

const AREAS = [
  "Rome", "Milan", "Florence", "Venice", "Naples", "Turin",
  "Bologna", "Palermo", "Genoa", "Verona", "Padua", "Bari",
  "Siena", "Pisa", "Perugia", "Lecce", "Salerno", "Como",
  "Bergamo", "Ravenna",
];

const STEPS = [
  { n: "01", title: "Get a Quote", desc: "Use our instant calculator for a fixed price in 60 seconds — no surprises." },
  { n: "02", title: "Choose Your Time", desc: "Pick a date and time that suits your schedule, including same-day." },
  { n: "03", title: "We Clean", desc: "Our professional team arrives fully equipped with eco-friendly products." },
  { n: "04", title: "Enjoy Your Space", desc: "Relax in your spotlessly clean home or business, backed by our guarantee." },
];

const REVIEWS = [
  { name: "Sarah Thompson", location: "Florence", text: "Exceptional service! Left my home absolutely spotless. The team was professional and thorough from start to finish.", avatar: "https://randomuser.me/api/portraits/women/44.jpg", initials: "ST" },
  { name: "Michael Chen", location: "Rome", text: "Best cleaning service in Italy. Highly recommended! My office has never looked this good. The attention to detail was outstanding.", avatar: "https://randomuser.me/api/portraits/men/32.jpg", initials: "MC" },
  { name: "Emma Wilson", location: "Venice", text: "Reliable, efficient, and great attention to detail. They transformed my place completely. Will never use another cleaning company.", avatar: "https://randomuser.me/api/portraits/women/50.jpg", initials: "EW" },
];

const TRUST = [
  { icon: Shield, label: "Fully Insured", sub: "All staff covered" },
  { icon: Award, label: "12+ Years", sub: "Trusted experience" },
  { icon: Star, label: "4.9★ Rating", sub: "1,500+ reviews" },
  { icon: Leaf, label: "Eco-Friendly", sub: "Safe products" },
  { icon: Clock, label: "Same-Day", sub: "Available 7 days" },
  { icon: Users, label: "Vetted Staff", sub: "Background checked" },
];

// ── Sub-sections ───────────────────────────────────────────────────────────────

const HeroSection = ({ hero }: { hero: ServicePageConfig["hero"] }) => (
  <section
    className="relative min-h-screen flex items-center overflow-hidden bg-cover bg-center"
    style={{ backgroundImage: `url('${hero.image ?? "/new/hero.jpg"}')` }}
    aria-label={hero.imageAlt ?? hero.heading}
    role="img"
  >
    <div className="absolute inset-0 z-0" style={{ background: "linear-gradient(135deg, rgba(15,36,25,0.88) 0%, rgba(31,61,43,0.75) 50%, rgba(0,0,0,0.4) 100%)" }} />

    {/* Decorative blobs */}
    <div className="absolute top-[18%] right-[7%] w-20 h-20 rounded-full border-4 border-[#FFC857] opacity-15 animate-bounce" style={{ animationDuration: "7s" }} />
    <div className="absolute bottom-[20%] left-[5%] w-14 h-14 bg-[#FFC857] opacity-10 rounded-[60%_40%_70%_30%]" style={{ animation: "float 6s ease-in-out infinite" }} />

    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-24 flex flex-col items-center text-center">
      {/* Badge */}
      <div
        className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-[0.72rem] font-bold uppercase tracking-widest"
        style={{ background: "rgba(255,200,87,0.15)", border: "1px solid rgba(255,200,87,0.35)", color: "#FFC857" }}
      >
        <Star className="w-3.5 h-3.5 fill-[#FFC857] stroke-[#FFC857]" />
        {hero.badge}
      </div>

      <h1
        className="text-white mb-5"
        style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 700, lineHeight: 1.15, textShadow: "0 2px 20px rgba(0,0,0,0.85)" }}
      >
        {hero.heading}
        <span className="block mt-2" style={{ color: "#FFC857", fontSize: "clamp(1.3rem, 2.5vw, 2rem)", fontWeight: 400 }}>
          {hero.subheading}
        </span>
      </h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <LeafBtn href="/get-quote" size="lg" color="orange">Get Free Quote</LeafBtn>
        <LeafBtn href="tel:03148932631" size="lg" color="green">Call Now</LeafBtn>
      </div>

      {/* Trust strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 w-full max-w-2xl">
        {TRUST.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex flex-col items-center text-center rounded-xl p-3"
            style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <Icon className="w-4 h-4 mb-1" style={{ color: "#FFC857" }} />
            <span className="text-[0.7rem] font-bold text-white leading-tight">{label}</span>
            <span className="text-[0.6rem] mt-0.5" style={{ color: "rgba(255,255,255,0.6)" }}>{sub}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Wave */}
    <div className="absolute bottom-[-2px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
      <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: 65, display: "block" }}>
        <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="white" />
      </svg>
    </div>

    <style>{`
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    `}</style>
  </section>
);

const OverviewSection = ({ overview }: { overview: ServicePageConfig["overview"] }) => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <p className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "#FFC857" }}>Overview</p>
        <h2 className="font-extrabold leading-tight mb-6" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63", fontFamily: "'Montserrat', sans-serif" }}>
          {overview.heading}
        </h2>
        <p className="leading-relaxed mb-8" style={{ fontSize: "1.05rem", color: "#5a7090" }}>{overview.text}</p>
        {overview.highlights.map((h, i) => (
          <div key={i} className="flex items-start gap-3 mb-3">
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#1F7A63" }} />
            <span style={{ color: "#5a7090", fontSize: "0.95rem" }}>{h}</span>
          </div>
        ))}
        <div className="mt-8">
          <LeafBtn href="/get-quote" size="md" color="green">Get Instant Quote</LeafBtn>
        </div>
      </div>

      {/* Blob image */}
      <div className="relative flex justify-center">
        <div className="absolute w-[72%] aspect-square rounded-full opacity-10 pointer-events-none"
          style={{ background: "#FFC857", filter: "blur(60px)", top: "10%", right: "5%" }} />
        <img src={overview.image ?? "/new/services.jpg"} alt={overview.imageAlt ?? overview.heading}
          className="relative z-10 w-full object-cover shadow-2xl"
          style={{ maxWidth: 440, aspectRatio: "4/5", borderRadius: "60% 40% 55% 45% / 50% 60% 40% 55%" }} />
        <div className="absolute z-20 bottom-6 left-4 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl" style={{ background: "#1F7A63" }}>
          <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: "#FFC857" }} />
          <div>
            <p className="text-white font-bold text-[0.82rem] leading-tight">100% Satisfaction Guarantee</p>
            <p className="text-[0.68rem]" style={{ color: "rgba(255,255,255,0.6)" }}>Or we re-clean for free</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const IncludedSection = ({ categories }: { categories: ServicePageConfig["included"] }) => (
  <section className="py-20 relative overflow-hidden" style={{ background: "#F0FAF6" }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <SectionHeading label="What's Included" title="Everything Covered — Nothing Missed" subtitle="A thorough, detailed clean across every area of your property." />
      <div className={`grid gap-6 ${categories.length === 2 ? "md:grid-cols-2" : categories.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] border" style={{ borderColor: "rgba(31,61,43,0.08)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#1F7A63" }}>
                <Icon className="w-6 h-6" style={{ color: "#FFC857" }} />
              </div>
              <h3 className="font-bold mb-4" style={{ color: "#1F7A63", fontSize: "1rem" }}>{cat.title}</h3>
              <ul className="space-y-2">
                {cat.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#FFC857" }} />
                    <span style={{ color: "#5a7090", fontSize: "0.88rem" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const AudienceSection = ({ audience }: { audience: ServicePageConfig["audience"] }) => (
  <section className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <SectionHeading label="Who It's For" title="This Service Is Perfect For You If..." />
      <div className={`grid gap-5 ${audience.length <= 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {audience.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="rounded-2xl p-6 text-center border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
              style={{ borderColor: "rgba(31,61,43,0.1)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300 group-hover:bg-[#1F7A63]"
                style={{ background: "#F0FAF6" }}>
                <Icon className="w-7 h-7 transition-colors duration-300 group-hover:text-[#FFC857]" style={{ color: "#1F7A63" }} />
              </div>
              <h3 className="font-bold mb-2" style={{ color: "#1F7A63", fontSize: "0.95rem" }}>{item.label}</h3>
              <p style={{ color: "#5a7090", fontSize: "0.85rem", lineHeight: 1.6 }}>{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const BenefitsSection = ({ benefits }: { benefits: ServicePageConfig["benefits"] }) => (
  <section className="py-20 relative overflow-hidden" style={{ background: "#1F7A63" }}>
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/3 translate-x-1/4 pointer-events-none"
      style={{ background: "#FFC857", filter: "blur(100px)" }} />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <SectionHeading label="Benefits" title="Why Choose Italia Clean" subtitle="Real outcomes — not just features." light />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <div key={i} className="rounded-2xl p-6 text-center" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(255,200,87,0.15)" }}>
                <Icon className="w-6 h-6" style={{ color: "#FFC857" }} />
              </div>
              <h3 className="font-bold mb-2 text-white" style={{ fontSize: "0.95rem" }}>{b.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.85rem", lineHeight: 1.6 }}>{b.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const HowItWorksSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <SectionHeading label="Process" title="How It Works" subtitle="Booking a clean is simple — done in minutes." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px" style={{ background: "rgba(31,61,43,0.12)" }} />
        {STEPS.map((step, i) => (
          <div key={i} className="flex flex-col items-center text-center relative">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5 font-extrabold text-[1.1rem] relative z-10 border-4"
              style={{ background: "#1F7A63", color: "#FFC857", borderColor: "#FFC857" }}>
              {step.n}
            </div>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63", fontSize: "1rem" }}>{step.title}</h3>
            <p style={{ color: "#5a7090", fontSize: "0.88rem", lineHeight: 1.65 }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PricingSection = ({ pricing }: { pricing: ServicePageConfig["pricing"] }) => (
  <section className="py-20 relative overflow-hidden" style={{ background: "#F0FAF6" }}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <SectionHeading label="Pricing" title="Transparent, Fixed Pricing" subtitle="No hidden fees. Get an exact quote instantly." />
      <div className={`grid gap-6 ${pricing.length === 2 ? "md:grid-cols-2 max-w-2xl mx-auto" : "md:grid-cols-3"}`}>
        {pricing.map((plan, i) => (
          <div key={i} className={`rounded-2xl p-8 flex flex-col relative border-2 ${plan.popular ? "shadow-2xl" : "shadow-md bg-white"}`}
            style={{ borderColor: plan.popular ? "#1F7A63" : "rgba(31,61,43,0.1)", background: plan.popular ? "#1F7A63" : "#ffffff" }}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[0.72rem] font-bold uppercase tracking-wider"
                style={{ background: "#FFC857", color: "#1F7A63" }}>
                Most Popular
              </div>
            )}
            <h3 className="font-extrabold text-[1.1rem] mb-1" style={{ color: plan.popular ? "#FFC857" : "#1F7A63" }}>{plan.name}</h3>
            <p className="text-[0.85rem] mb-2" style={{ color: plan.popular ? "rgba(255,255,255,0.65)" : "#5a7090" }}>{plan.description}</p>
            {plan.startingFrom && (
              <p className="font-bold text-[0.9rem] mb-5" style={{ color: plan.popular ? "#FFC857" : "#1F7A63" }}>From {plan.startingFrom}</p>
            )}
            <ul className="space-y-3 flex-grow mb-8">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: plan.popular ? "#FFC857" : "#1F7A63" }} />
                  <span style={{ color: plan.popular ? "rgba(255,255,255,0.8)" : "#5a7090", fontSize: "0.88rem" }}>{f}</span>
                </li>
              ))}
            </ul>
            <LeafBtn href="/get-quote" size="md" color={plan.popular ? "orange" : "green"} className="w-full justify-center">
              Get a Quote
            </LeafBtn>
          </div>
        ))}
      </div>
      <p className="text-center mt-8 text-[0.85rem]" style={{ color: "#5a7090" }}>
        All prices are fixed and inclusive. Call <a href="tel:03148932631" className="font-bold" style={{ color: "#1F7A63" }}>03148932631</a> for a custom quote.
      </p>
    </div>
  </section>
);

const AreasSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <SectionHeading label="Service Areas" title="Serving All of Italy" subtitle="We cover every major city and region across Italy." />
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {AREAS.map((city) => (
          <span key={city} className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.85rem] font-medium border"
            style={{ borderColor: "rgba(31,61,43,0.15)", color: "#1F7A63", background: "#F0FAF6" }}>
            <MapPin className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
            {city}
          </span>
        ))}
      </div>
      <p className="text-center text-[0.88rem]" style={{ color: "#5a7090" }}>
        Don't see your city? <a href="tel:03148932631" className="font-bold" style={{ color: "#1F7A63" }}>Call us</a> — we likely cover your area too.
      </p>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className="py-20 relative overflow-hidden" style={{ background: "#F0FAF6" }}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <SectionHeading label="Reviews" title="What Our Customers Say" />
      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden border-4 shadow-lg mb-[-2rem] relative z-10"
              style={{ borderColor: i === 1 ? "#FFC857" : "#1F7A63" }}>
              <img src={r.avatar} alt={r.name} className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = "none"; }} />
            </div>
            <div className="w-full rounded-2xl pt-10 pb-6 px-6 text-center border bg-white shadow-sm"
              style={{ borderColor: "rgba(31,61,43,0.08)" }}>
              <p className="font-extrabold uppercase tracking-wide text-[0.78rem] mb-1" style={{ color: "#1F7A63" }}>{r.name}</p>
              <p className="text-[0.7rem] mb-3" style={{ color: "#FFC857" }}>{r.location}</p>
              <div className="flex justify-center gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-[#FFC857] stroke-[#FFC857]" />)}
              </div>
              <Quote className="w-5 h-5 mx-auto mb-2 opacity-20" style={{ color: "#1F7A63" }} />
              <p style={{ color: "#5a7090", fontSize: "0.88rem", lineHeight: 1.65 }}>{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = ({ faqs }: { faqs: ServicePageConfig["faqs"] }) => (
  <section className="py-20 bg-white">
    <div className="max-w-3xl mx-auto px-4 sm:px-6">
      <SectionHeading label="FAQ" title="Frequently Asked Questions" subtitle="Everything you need to know before booking." />
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`}
            className="bg-white rounded-2xl border px-6 shadow-sm data-[state=open]:shadow-md data-[state=open]:border-[#1F7A63]/20 transition-all duration-300"
            style={{ borderColor: "rgba(31,61,43,0.1)" }}>
            <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-[15px]" style={{ color: "#1F7A63" }}>
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-[14px] leading-[1.75]" style={{ color: "#5a7090" }}>
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

const CTASection = ({ cta }: { cta: ServicePageConfig["cta"] }) => (
  <section className="py-20 relative overflow-hidden" style={{ background: "#1F7A63" }}>
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/3 translate-x-1/4 pointer-events-none"
      style={{ background: "#FFC857", filter: "blur(100px)" }} />
    <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 translate-y-1/3 -translate-x-1/4 pointer-events-none"
      style={{ background: "#FFC857", filter: "blur(100px)" }} />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
      <h2 className="font-extrabold text-white mb-4 leading-tight" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontFamily: "'Montserrat', sans-serif" }}>
        {cta.heading}
      </h2>
      <p className="mb-10 mx-auto" style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.05rem", maxWidth: 480 }}>
        {cta.subtext}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <LeafBtn href="/get-quote" size="lg" color="orange">Get Free Quote</LeafBtn>
        <LeafBtn href="tel:03148932631" size="lg" color="green">
          <Phone className="w-4 h-4" /> Call 03148932631
        </LeafBtn>
      </div>
    </div>
  </section>
);

// ── Main template ──────────────────────────────────────────────────────────────

export function ServicePageTemplate({ config }: { config: ServicePageConfig }) {
  // Derive a route path from the canonical URL for breadcrumb / @id stability.
  const path = (() => {
    try {
      return new URL(config.seo.canonical).pathname || "/";
    } catch {
      return "/";
    }
  })();
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: config.hero.heading.replace(/^Professional\s+/i, "").replace(/\s+in Italy$/i, ""), url: path },
  ];

  const autoSchema = [
    ...servicePageBundle({
      name: config.hero.heading,
      description: config.seo.description,
      url: path,
      image: config.hero.image,
      faqs: config.faqs,
      breadcrumbs,
    }),
    breadcrumbList(breadcrumbs),
    organization(),
  ];

  // If a config explicitly supplies its own schema, use that; otherwise fall
  // back to the auto-built bundle.
  const schema = config.seo.schema ?? autoSchema;

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={config.seo.title}
        description={config.seo.description}
        canonical={config.seo.canonical}
        type="website"
        schema={schema}
      />
      <HeroSection hero={config.hero} />
      <OverviewSection overview={config.overview} />
      <IncludedSection categories={config.included} />
      <AudienceSection audience={config.audience} />
      <BenefitsSection benefits={config.benefits} />
      <HowItWorksSection />
      <PricingSection pricing={config.pricing} />
      <AreasSection />
      <TestimonialsSection />
      <FAQSection faqs={config.faqs} />
      <CTASection cta={config.cta} />
      <GetInTouchSection />
    </div>
  );
}
