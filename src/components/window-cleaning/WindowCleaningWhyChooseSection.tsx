import { Sparkles, Droplets, LayoutGrid, Award } from "lucide-react";

const whyChooseUs = [
    {
        title: "Streak-Free Guarantee",
        description: "We use professional-grade squeegees and microfiber technology to ensure a perfect, crystal-clear finish every time.",
        icon: Sparkles,
    },
    {
        title: "Pure Water Technology",
        description: "Utilizing water-fed poles for high-reach windows, ensuring a chemical-free clean that stays cleaner for longer.",
        icon: Droplets,
    },
    {
        title: "Full-Frame Care",
        description: "We don't just clean the glass; we wipe down frames and clear tracks of debris for a comprehensive result.",
        icon: LayoutGrid,
    },
    {
        title: "100% Satisfaction",
        description: "If your windows aren't sparkling, we'll make it right at no extra cost — that is the Italia Clean promise.",
        icon: Award,
    },
];

const WindowCleaningWhyChooseSection = () => {
    return (
        <section
            className="py-20 px-4 relative overflow-hidden bg-cover bg-center bg-fixed"
            style={{ backgroundImage: "url('/residential_why_choose_us_bg.png')" }}
        >
            {/* White overlay for readability */}
            <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]" />

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#1F7A63] opacity-[0.08] rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1F7A63] opacity-[0.08] rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3" />

            <div className="max-w-screen-xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <span
                        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
                        style={{ background: "rgba(142,198,63,0.12)", border: "1px solid rgba(142,198,63,0.3)", color: "#6fa830" }}
                    >
                        <Sparkles className="w-3.5 h-3.5" /> Why Choose Us
                    </span>
                    <h2 className="font-extrabold mb-3" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", color: "#1F7A63" }}>
                        Why Choose Italia Clean
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
                    {whyChooseUs.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <div
                                key={index}
                                className="p-[3px] rounded-[22px] bg-gradient-to-br from-[#1F7A63] via-[#1F7A63] to-[#1F7A63] shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-2 group"
                            >
                                <div className="h-full bg-white rounded-[20px] p-8 text-center sm:text-left flex flex-col items-center sm:items-start">
                                    <div className="bg-[#F0FAF6] text-[#1F7A63] w-14 h-14 rounded-[16px] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#1F7A63] group-hover:text-white transition-all duration-300">
                                        <IconComponent className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-[1.2rem] font-bold text-[#1F7A63] mb-3 group-hover:text-[#1F7A63] transition-colors">
                                        {feature.title}
                                    </h3>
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

export default WindowCleaningWhyChooseSection;
