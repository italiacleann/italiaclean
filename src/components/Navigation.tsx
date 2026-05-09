import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronUp, Home, Building2, Sparkles, Droplets, AppWindow, Waves, Grid2X2, Key, SunMedium } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface NavigationProps {
  isTransparent?: boolean;
}

const Navigation = ({ isTransparent = false }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: lang === "it" ? "Pulizie Residenziali" : "Residential Cleaning", path: "/services/residential", icon: <Home className="w-4 h-4" /> },
    { name: lang === "it" ? "Pulizie Commerciali" : "Commercial Cleaning", path: "/services/commercial", icon: <Building2 className="w-4 h-4" /> },
    { name: lang === "it" ? "Pulizia Profonda" : "Deep Cleaning", path: "/services/deep-cleaning", icon: <Sparkles className="w-4 h-4" /> },
    { name: lang === "it" ? "Idropulitura" : "Pressure Washing", path: "/services/pressure-washing", icon: <Droplets className="w-4 h-4" /> },
    { name: lang === "it" ? "Pulizia Tappeti" : "Window Cleaning", path: "/services/window-cleaning", icon: <AppWindow className="w-4 h-4" /> },
    { name: lang === "it" ? "Lavaggio Vetri" : "Carpet Cleaning", path: "/services/carpet", icon: <Waves className="w-4 h-4" /> },
    { name: lang === "it" ? "Piastrelle e Fughe" : "Tile & Grout Cleaning", path: "/services/tile-grout", icon: <Grid2X2 className="w-4 h-4" /> },
    { name: lang === "it" ? "Fine Affitto" : "End of Lease Cleaning", path: "/services/end-of-lease", icon: <Key className="w-4 h-4" /> },
    { name: lang === "it" ? "Pannelli Solari" : "Solar Panel Cleaning", path: "/services/solar-panel", icon: <SunMedium className="w-4 h-4" /> },
  ];

  const isHeroState = isTransparent && !scrolled;

  const navClasses = `fixed top-0 w-full z-50 transition-all duration-300 ${
    isHeroState
      ? "bg-transparent py-3 md:py-4"
      : "bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] border-b border-[rgba(26,92,138,0.05)] py-2.5 md:py-3"
  }`;

  const linkClasses = `font-bold text-[0.8rem] tracking-wide transition-colors flex items-center gap-1 ${
    isHeroState ? "text-white hover:text-[#FFC857]" : "text-[#1F7A63] hover:text-[#1F7A63]"
  }`;

  return (
    <nav className={navClasses}>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">

        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <img
            src="/logo.png"
            alt="Italia Clean Professional Cleaning Services"
            className={`transition-all duration-300 object-contain ${
              isHeroState ? "h-14 sm:h-16 md:h-20 w-auto max-w-[400px]" : "h-12 sm:h-14 md:h-16 w-auto max-w-[180px]"
            }`}
            style={{ filter: isHeroState ? "brightness(0) invert(1)" : "none" }}
          />
        </Link>

        {/* Desktop Navigation Links — absolutely centered */}
        <div className="hidden lg:flex items-center space-x-6 absolute left-1/2 -translate-x-1/2">
          <Link to="/" className={linkClasses}>{t.nav.home}</Link>

          {/* Services Dropdown */}
          <div className="relative group">
            <Link to="/services" className={linkClasses}>
              {t.nav.services}
              <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-180" />
            </Link>
            <div className="absolute top-full left-0 pt-4 w-[280px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="bg-white rounded-[16px] shadow-[0_14px_40px_rgba(0,0,0,0.1)] border-[1.5px] border-[rgba(26,92,138,0.08)] py-2 overflow-hidden transform origin-top transition-transform scale-95 group-hover:scale-100 duration-200">
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="flex items-center gap-3 px-4 py-2.5 text-[0.8rem] font-medium text-[#5a7090] hover:text-[#1F7A63] hover:bg-[#F0FAF6] group/item transition-colors"
                  >
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#F0EBD8] text-[#1F7A63] group-hover/item:bg-[#1F7A63] group-hover/item:text-white transition-colors">
                      {service.icon}
                    </div>
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/about" className={linkClasses}>{t.nav.about}</Link>
          <Link to="/blog" className={linkClasses}>{t.nav.blog}</Link>
          <Link to="/contact" className={linkClasses}>{t.nav.contact}</Link>
        </div>

        {/* Right: Lang switcher + Get Quote */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "it" : "en")}
            className="text-[0.75rem] font-bold px-3 py-1.5 rounded-full transition-all duration-200"
            style={{
              background: isHeroState ? "rgba(255,255,255,0.15)" : "rgba(31,61,43,0.08)",
              color: isHeroState ? "#ffffff" : "#1F7A63",
              border: isHeroState ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(31,61,43,0.15)",
            }}
            title={lang === "en" ? "Switch to Italian" : "Passa all'inglese"}
          >
            {lang === "en" ? "🇮🇹 IT" : "🇬🇧 EN"}
          </button>

          <Link
            to="/get-quote"
            className="inline-flex items-center justify-center bg-[#1F7A63] text-[#fff] font-bold text-[0.8rem] px-6 py-2.5 transition-all duration-300"
            style={{ borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isHeroState ? "#FFC857" : "#1F7A63";
              e.currentTarget.style.color = isHeroState ? "#1F7A63" : "#ffffff";
              e.currentTarget.style.borderRadius = "5px 20px 5px 20px";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1F7A63";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.borderRadius = "20px 5px 20px 5px";
            }}
          >
            {t.nav.getQuote}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "it" : "en")}
            className="text-[0.72rem] font-bold px-2.5 py-1 rounded-full"
            style={{
              background: isHeroState ? "rgba(255,255,255,0.15)" : "rgba(31,61,43,0.08)",
              color: isHeroState ? "#ffffff" : "#1F7A63",
              border: isHeroState ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(31,61,43,0.15)",
            }}
          >
            {lang === "en" ? "🇮🇹" : "🇬🇧"}
          </button>
          <Link
            to="/get-quote"
            className="hidden sm:inline-flex items-center justify-center bg-[#1F7A63] text-[#fff] font-bold text-[0.7rem] px-3 py-1.5 transition-all duration-300"
            style={{ borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isHeroState ? "#FFC857" : "#1F7A63";
              e.currentTarget.style.color = isHeroState ? "#1F7A63" : "#ffffff";
              e.currentTarget.style.borderRadius = "5px 20px 5px 20px";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#1F7A63";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.borderRadius = "20px 5px 20px 5px";
            }}
          >
            {t.nav.getQuote}
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isHeroState
                ? "text-white hover:bg-white/10"
                : "text-[#1F7A63] bg-[#F0FAF6] hover:bg-[#F0EBD8] border-[1.5px] border-[rgba(26,92,138,0.08)]"
            }`}
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden absolute left-0 right-0 top-[100%] transition-all duration-300 ease-in-out overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] bg-white border-t border-[rgba(26,92,138,0.05)] ${
          isOpen ? "opacity-100 max-h-[85vh] visible" : "opacity-0 max-h-0 invisible"
        }`}
      >
        <div className="flex flex-col px-6 py-6 pb-12 overflow-y-auto max-h-[85vh] gap-3">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-[1.1rem] font-bold text-[#1F7A63] border-b border-gray-100 pb-3">{t.nav.home}</Link>

          <div className="flex flex-col border-b border-gray-100 pb-2">
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="flex items-center justify-between w-full text-left text-[1.1rem] font-bold text-[#1F7A63] pb-3"
            >
              {t.nav.services}
              {mobileServicesOpen ? <ChevronUp className="w-5 h-5 text-[#1F7A63]" /> : <ChevronDown className="w-5 h-5 text-[#1F7A63]" />}
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? "max-h-[500px] opacity-100 mb-2" : "max-h-0 opacity-0"}`}>
              <div className="pl-4 flex flex-col gap-1 pb-2">
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-[0.95rem] font-medium text-[#5a7090] hover:text-[#1F7A63] transition-colors py-2"
                  >
                    <span className="text-[#1F7A63]">{service.icon}</span>
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/about" onClick={() => setIsOpen(false)} className="text-[1.1rem] font-bold text-[#1F7A63] border-b border-gray-100 pb-3 pt-1">{t.nav.about}</Link>
          <Link to="/blog" onClick={() => setIsOpen(false)} className="text-[1.1rem] font-bold text-[#1F7A63] border-b border-gray-100 pb-3 pt-1">{t.nav.blog}</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-[1.1rem] font-bold text-[#1F7A63] pb-2 pt-1">{t.nav.contact}</Link>

          <Link
            to="/get-quote"
            onClick={() => setIsOpen(false)}
            className="w-full text-center bg-[#1F7A63] text-[#fff] font-bold text-[1rem] px-6 py-3.5 mt-2 transition-all duration-300"
            style={{ borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#FFC857"; e.currentTarget.style.color = "#1F7A63"; e.currentTarget.style.borderRadius = "5px 20px 5px 20px"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#1F7A63"; e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.borderRadius = "20px 5px 20px 5px"; }}
          >
            {t.nav.getQuote}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
