import { Link } from "react-router-dom";
import { Home, Building2, Sparkles, Droplet, Wind, Globe, Grid3x3, Key, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesSection = () => {
  const { t } = useLanguage();
  const s = t.services;

  const services = [
    { key: "residential", title: t.nav.home === "HOME" ? "Residential Cleaning" : "Pulizie Residenziali", description: s.residential, icon: Home, path: "/services/residential" },
    { key: "commercial", title: t.nav.home === "HOME" ? "Commercial Cleaning" : "Pulizie Commerciali", description: s.commercial, icon: Building2, path: "/services/commercial" },
    { key: "deep", title: t.nav.home === "HOME" ? "Deep Cleaning" : "Pulizia Profonda", description: s.deep, icon: Sparkles, path: "/services/deep-cleaning" },
    { key: "pressure", title: t.nav.home === "HOME" ? "Pressure Washing" : "Idropulitura", description: s.pressure, icon: Droplet, path: "/services/pressure-washing" },
    { key: "carpet", title: t.nav.home === "HOME" ? "Carpet Cleaning" : "Pulizia Tappeti", description: s.carpet, icon: Wind, path: "/services/carpet" },
    { key: "window", title: t.nav.home === "HOME" ? "Window Cleaning" : "Lavaggio Vetri", description: s.window, icon: Globe, path: "/services/window-cleaning" },
    { key: "tile", title: t.nav.home === "HOME" ? "Tile & Grout Cleaning" : "Piastrelle e Fughe", description: s.tile, icon: Grid3x3, path: "/services/tile-grout" },
    { key: "lease", title: t.nav.home === "HOME" ? "End of Lease" : "Fine Affitto", description: s.lease, icon: Key, path: "/services/end-of-lease" },
    { key: "solar", title: t.nav.home === "HOME" ? "Solar Panel Cleaning" : "Pannelli Solari", description: s.solar, icon: Sun, path: "/services/solar-panel" },
  ];

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/new/services.jpg')" }}
    >
{/* Green gradient overlay */}
        <div className="absolute inset-0 z-0" style={{ background: "linear-gradient(135deg, rgba(31,122,99,0.72) 0%, rgba(31,122,99,0.45) 50%, rgba(0,0,0,0.25) 100%)" }} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
            style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(200,169,106,0.5)", color: "#1F7A63" }}>
            <Sparkles className="w-3.5 h-3.5" /> {s.badge}
          </span>
          <h2 className="font-extrabold mb-3 text-white" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", textShadow: "0 2px 16px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.9)" }}>
            {s.heading}
          </h2>
          <p className="text-[0.9rem] max-w-2xl mx-auto leading-relaxed text-white" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>
            {s.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.key}
                className="group p-[2px] rounded-[22px] bg-gradient-to-br from-[#1F7A63] via-[#FFC857] to-[#1F7A63] shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <Link
                  to={service.path}
                  className="bg-white rounded-[20px] p-8 h-full block"
                >
                  <div className="bg-gradient-to-br from-[#1F7A63] to-[#FFC857] w-14 h-14 rounded-[16px] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="text-white h-7 w-7" />
                  </div>
                  <h3 className="text-[1.3rem] font-bold text-[#1F7A63] mb-3">{service.title}</h3>
                  <p className="text-[1rem] text-[#5a7090] leading-relaxed">{service.description}</p>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
