import { Link, useLocation } from "react-router-dom";
import { MapPin, Clock, Star, Shield, Leaf } from "lucide-react";
import { WaveDown } from "@/components/ui/brand";
import { useLanguage } from "@/contexts/LanguageContext";

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const Footer = () => {
  const location = useLocation();
  const { t, lang, setLang } = useLanguage();
  const path = location.pathname.replace(/\/$/, "");
  const isDarkCtaPage = path === "" || path.startsWith("/services") || path === "/about" || path === "/contact" || path.startsWith("/blog") || path === "/thank-you" || path.startsWith("/ad/");
  const waveFrom = isDarkCtaPage ? "#1F7A63" : path === "/get-quote" ? "#F3F4F6" : "white";

  const services = [
    { name: lang === "it" ? "Pulizie Residenziali" : "Residential Cleaning", path: "/services/residential" },
    { name: lang === "it" ? "Pulizie Commerciali" : "Commercial Cleaning", path: "/services/commercial" },
    { name: lang === "it" ? "Pulizia Profonda" : "Deep Cleaning", path: "/services/deep-cleaning" },
    { name: lang === "it" ? "Pulizia Tappeti" : "Carpet Cleaning", path: "/services/carpet" },
    { name: lang === "it" ? "Piastrelle e Fughe" : "Tile & Grout Cleaning", path: "/services/tile-grout" },
    { name: lang === "it" ? "Idropulitura" : "Pressure Washing", path: "/services/pressure-washing" },
    { name: lang === "it" ? "Pannelli Solari" : "Solar Panel Cleaning", path: "/services/solar-panel" },
    { name: lang === "it" ? "Fine Affitto" : "End of Lease Cleaning", path: "/services/end-of-lease" },
  ];

  const quickLinks = [
    { name: lang === "it" ? "Home" : "Home", path: "/" },
    { name: lang === "it" ? "Chi Siamo" : "About Us", path: "/about" },
    { name: lang === "it" ? "Blog" : "Blog", path: "/blog" },
    { name: lang === "it" ? "Contatti" : "Contact", path: "/contact" },
    { name: lang === "it" ? "Preventivo Istantaneo" : "See Instant Pricing", path: "/get-quote" },
    { name: lang === "it" ? "Privacy Policy" : "Privacy Policy", path: "/privacy-policy" },
    { name: lang === "it" ? "Termini di Servizio" : "Terms of Service", path: "/terms-of-service" },
  ];

  return (
    <>
      <WaveDown from={waveFrom} to="#1F7A63" />
      <footer style={{ background: "linear-gradient(180deg, #1F7A63 0%, #166B54 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

            {/* Brand */}
            <div>
              <Link to="/" onClick={scrollToTop} className="inline-block mb-4">
                <img
                  src="/logo.png"
                  alt="Italia Clean Professional Cleaning Services"
                  className="h-14 sm:h-16 w-auto max-w-[200px] object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </Link>
              <p className="text-[0.82rem] leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>
                {t.footer.tagline}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {[
                  { icon: Star, label: "4.9★" },
                  { icon: Shield, label: lang === "it" ? "Assicurato" : "Insured" },
                  { icon: Leaf, label: lang === "it" ? "Ecologico" : "Eco-Friendly" },
                ].map(({ icon: Icon, label }) => (
                  <span key={label}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold"
                    style={{ background: "rgba(200,169,106,0.2)", color: "#FFC857" }}>
                    <Icon className="w-3 h-3" /> {label}
                  </span>
                ))}
              </div>
              {/* Language switcher in footer */}
              <button
                onClick={() => setLang(lang === "en" ? "it" : "en")}
                className="inline-flex items-center gap-2 text-[0.75rem] font-semibold px-3 py-1.5 rounded-full transition-all duration-200"
                style={{ background: "rgba(200,169,106,0.15)", border: "1px solid rgba(200,169,106,0.3)", color: "#FFC857" }}
              >
                {lang === "en" ? "🇮🇹 Switch to Italiano" : "🇬🇧 Switch to English"}
              </button>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-[0.78rem] font-bold uppercase tracking-wider mb-5" style={{ color: "#FFC857" }}>
                {t.footer.ourServices}
              </h3>
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <li key={service.path}>
                    <Link
                      to={service.path}
                      onClick={scrollToTop}
                      className="text-[0.82rem] transition-colors hover:text-[#FFC857] flex items-center gap-2 group"
                      style={{ color: "rgba(255,255,255,0.65)" }}
                    >
                      <span className="w-1 h-1 rounded-full flex-shrink-0 transition-all group-hover:w-2" style={{ background: "#FFC857" }} />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-[0.78rem] font-bold uppercase tracking-wider mb-5" style={{ color: "#FFC857" }}>
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={scrollToTop}
                      className="text-[0.82rem] transition-colors hover:text-[#FFC857] flex items-center gap-2 group"
                      style={{ color: "rgba(255,255,255,0.65)" }}
                    >
                      <span className="w-1 h-1 rounded-full flex-shrink-0 transition-all group-hover:w-2" style={{ background: "#FFC857" }} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Hours only — no phone/email */}
            <div>
              <h3 className="text-[0.78rem] font-bold uppercase tracking-wider mb-5" style={{ color: "#FFC857" }}>
                {t.footer.contactUs}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-[0.82rem]" style={{ color: "rgba(255,255,255,0.75)" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(200,169,106,0.15)" }}>
                    <MapPin className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-[0.82rem]">{t.footer.location}</div>
                    <div className="text-[0.72rem]" style={{ color: "rgba(255,255,255,0.45)" }}>{t.footer.locationSub}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[0.82rem]" style={{ color: "rgba(255,255,255,0.75)" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(200,169,106,0.15)" }}>
                    <Clock className="w-3.5 h-3.5" style={{ color: "#FFC857" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-[0.82rem]">{t.footer.hours}</div>
                    <div className="text-[0.72rem]" style={{ color: "rgba(255,255,255,0.45)" }}>
                      {lang === "it" ? "Emergenze 24/7" : "Emergency 24/7"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
