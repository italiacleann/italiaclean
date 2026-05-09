import { Camera, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const PortfolioSection = () => {
  const { t } = useLanguage();
  const p = t.portfolio;

  const portfolio = [
    { img: "/Landing/v1.jpeg", label: "Tile & Grout Restoration", tag: "Before → After" },
    { img: "/Landing/v2.jpeg", label: "Shower Deep Clean", tag: "Before → After" },
    { img: "/Landing/v3.jpeg", label: "Floor Polishing", tag: "Before → After" },
    { img: "/Landing/v4.jpeg", label: "Wall & Mould Removal", tag: "Before → After" },
    { img: "/Landing/v5.jpeg", label: "Outdoor Pressure Wash", tag: "Before → After" },
    { img: "/Landing/v6.jpeg", label: "Oven Deep Clean", tag: "Before → After" },
  ];

  return (
    <section id="portfolio" className="pt-20 pb-20 px-4 sm:px-6 lg:px-8" style={{ background: "#F0FAF6" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
            style={{ background: "rgba(31,61,43,0.08)", border: "1px solid rgba(31,61,43,0.18)", color: "#1F7A63" }}>
            <Camera className="w-3.5 h-3.5" /> {p.badge}
          </span>
          <h2 className="font-extrabold mb-3" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63" }}>
            {p.heading}{" "}
            <span style={{ color: "#1F7A63" }}>{p.headingSpan}</span>
          </h2>
          <p className="text-[0.9rem] max-w-xl mx-auto leading-relaxed" style={{ color: "#5a7090" }}>
            {p.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {portfolio.map(({ img, label, tag }) => (
            <div key={label} className="group relative rounded-[20px] overflow-hidden cursor-pointer"
              style={{ boxShadow: "0 6px 28px rgba(0,0,0,0.12)", border: "2px solid rgba(26,92,138,0.06)" }}>
              <div className="w-full" style={{ aspectRatio: "3/2.4" }}>
                <img src={img} alt={label} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{ background: "linear-gradient(to top, rgba(31,61,43,0.88) 0%, rgba(31,61,43,0.3) 40%, transparent 65%)" }} />
              <div className="absolute top-3 left-3 z-10">
                <span className="text-[0.68rem] font-bold px-3 py-1.5 rounded-full text-[#1F7A63]"
                  style={{ background: "#FFC857", backdropFilter: "blur(4px)" }}>
                  {tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                <p className="text-white font-bold text-[0.95rem] drop-shadow-lg">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 font-bold text-[0.95rem] px-9 py-3.5 text-[#1F7A63] transition-all duration-300"
            style={{ background: "#FFC857", borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#E6A820"; e.currentTarget.style.borderRadius = "5px 20px 5px 20px"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#FFC857"; e.currentTarget.style.borderRadius = "20px 5px 20px 5px"; }}>
            {p.cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
