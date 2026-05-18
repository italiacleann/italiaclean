import { Link } from "react-router-dom";
import { Star, Shield, Leaf, Award } from "lucide-react";
import heroImage from "/new/hero-new.png";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <div className="font-sans overflow-x-hidden">
      <section
        className="relative min-h-screen flex items-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >

        {/* Green gradient overlay */}
        <div className="absolute inset-0 z-0" style={{ background: "linear-gradient(135deg, rgba(31,122,99,0.72) 0%, rgba(31,122,99,0.45) 50%, rgba(0,0,0,0.25) 100%)" }} />

        {/* Decorative blobs */}
        <div className="absolute top-[20%] right-[8%] w-20 h-20 rounded-full border-4 border-[#FFC857] opacity-15 animate-bounce" style={{ animationDuration: "7s" }} />
        <div className="absolute bottom-[22%] left-[5%] w-14 h-16 bg-[#1F7A63] opacity-15 rounded-[60%_40%_70%_30%]" style={{ animation: "float 6s ease-in-out infinite" }} />
        <div className="absolute top-[55%] left-[42%] w-8 h-8 rounded-full bg-[#FFC857] opacity-10" style={{ animation: "float 8s ease-in-out infinite reverse" }} />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 lg:pt-32 lg:pb-28 flex flex-col items-center text-center">

          <h1
            className="text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "40px", fontWeight: 800, lineHeight: "48px", color: "rgb(255,255,255)", textShadow: "0 2px 20px rgba(0,0,0,0.85), 0 1px 6px rgba(0,0,0,0.9)" }}
          >
            {h.title}
            <span className="block mt-1" style={{ color: "#FFC857" }}>
              {h.subtitle}
            </span>
          </h1>

          <p
            className="mb-6 max-w-2xl"
            style={{ fontFamily: "'Roboto', sans-serif", fontSize: "16px", fontWeight: 400, lineHeight: "1.5", color: "rgba(255,255,255,0.85)" }}
          >
            {h.body}{" "}
            <strong style={{ color: "#ffffff" }}>{h.bodyStrong}</strong>{" "}
            {t.nav.home === "HOME"
              ? "for over 12 years. Plant-based products, trained professionals, guaranteed satisfaction."
              : "da oltre 12 anni. Prodotti vegetali, professionisti formati, soddisfazione garantita."}
          </p>

          {/* CTA Button */}
          <div className="mb-10">
            <Link
              to="/get-quote"
              className="inline-flex items-center justify-center bg-[#FFC857] text-[#1F7A63] font-bold text-[1rem] px-12 py-4 transition-all duration-300"
              style={{ borderRadius: "20px 5px 20px 5px" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#E6A820";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#FFC857";
                (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
              }}
            >
              {h.cta}
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl">
            {[
              { icon: Star, primary: h.trustRating, secondary: h.trustRatingSub },
              { icon: Shield, primary: h.trustInsured, secondary: h.trustInsuredSub },
              { icon: Leaf, primary: h.trustEco, secondary: h.trustEcoSub },
              { icon: Award, primary: h.trustYears, secondary: h.trustYearsSub },
            ].map(({ icon: Icon, primary, secondary }) => (
              <div
                key={primary}
                className="flex flex-col items-center text-center rounded-[12px] p-3"
                style={{ background: "rgba(255,255,255,0.09)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)" }}
              >
                <Icon className="w-4 h-4 mb-1.5" style={{ color: "#FFC857" }} />
                <span className="text-[0.78rem] font-bold" style={{ color: "#FFC857" }}>{primary}</span>
                <span className="text-[0.68rem] mt-0.5 leading-snug" style={{ color: "rgba(255,255,255,0.7)" }}>{secondary}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-[-2px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: 65, display: "block" }}>
            <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="white" />
          </svg>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
