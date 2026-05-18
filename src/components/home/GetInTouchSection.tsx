import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const GetInTouchSection = () => {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F7F6] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1F7A63] opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1F7A63] opacity-10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
            style={{ background: "rgba(31,122,99,0.08)", border: "1px solid rgba(31,122,99,0.2)", color: "#1F7A63" }}>
            <Calendar className="w-3.5 h-3.5" /> {c.badge}
          </span>
          <h2 className="text-[#1F7A63] font-extrabold mb-3" style={{ fontSize: "clamp(1.9rem, 3vw, 2.8rem)" }}>
            {c.heading}
          </h2>
          <p className="text-[0.9rem] max-w-2xl mx-auto leading-relaxed mb-10" style={{ color: "#5A7560" }}>
            {c.sub}
          </p>

          <Link
            to="/get-quote"
            className="inline-flex items-center justify-center bg-[#FFC857] text-[#1F7A63] font-bold text-[1.1rem] px-10 py-4 shadow-[0_8px_25px_rgba(255,200,87,0.3)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(255,200,87,0.45)] transition-all duration-300"
            style={{ borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderRadius = "5px 20px 5px 20px";
              e.currentTarget.style.background = "#E6A820";
              e.currentTarget.style.color = "#1F7A63";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderRadius = "20px 5px 20px 5px";
              e.currentTarget.style.background = "#FFC857";
              e.currentTarget.style.color = "#1F7A63";
            }}
          >
            {c.cta}
          </Link>
        </div>


      </div>
    </section>
  );
};

export default GetInTouchSection;
