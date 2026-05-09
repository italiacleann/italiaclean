import { Shield, Leaf, Clock, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WhyChooseUsSection = () => {
  const { t } = useLanguage();
  const w = t.why;

  const features = [
    { title: w.f1title, description: w.f1desc, icon: Shield },
    { title: w.f2title, description: w.f2desc, icon: Leaf },
    { title: w.f3title, description: w.f3desc, icon: Clock },
    { title: w.f4title, description: w.f4desc, icon: Award },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1F7A63] opacity-[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1F7A63] opacity-[0.03] rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
            style={{ background: "rgba(31,122,99,0.08)", border: "1px solid rgba(31,122,99,0.18)", color: "#1F7A63" }}>
            <Shield className="w-3.5 h-3.5" /> {w.badge}
          </span>
          <h2 className="font-extrabold mb-3" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63" }}>
            {w.heading}{" "}
            <span style={{ color: "#1F7A63" }}>{w.headingSpan}</span>
          </h2>
          <p className="text-[0.9rem] max-w-xl mx-auto leading-relaxed" style={{ color: "#5a7090" }}>
            {w.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-[2px] rounded-[22px] bg-gradient-to-br from-[#1F7A63] via-[#FFC857] to-[#1F7A63] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="h-full bg-white rounded-[20px] p-8">
                  <div className="bg-[#F5F7F6] text-[#1F7A63] w-14 h-14 rounded-[16px] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#1F7A63] group-hover:text-white transition-all duration-300">
                    <IconComponent className="h-7 w-7" />
                  </div>
                  <h3 className="text-[1.2rem] font-bold text-[#1F7A63] mb-3">{feature.title}</h3>
                  <p className="text-[1rem] text-[#5a7090] leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
