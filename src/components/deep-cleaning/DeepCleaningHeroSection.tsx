import { Link } from "react-router-dom";
import { Phone, Sparkles, Home, Shield, Star, Calendar, Leaf, Building, Briefcase } from "lucide-react";

interface HeroProps {
    title?: string;
    subtitle?: string;
    backgroundImage?: string;
    badgeText?: string;
    isCommercial?: boolean;
}

const DeepCleaningHeroSection = ({
    title = "Deep Cleaning Italy � The Complete Reset for Homes & Workplaces",
    subtitle = "A Full Reset � Not Just a Refresh",
    backgroundImage = "url('/Deep_cleaning.webp')",
    badgeText = "Italy's Deep Clean Specialists",
    isCommercial = true
}: HeroProps) => {
    return (
        <section
            className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-cover bg-center"
            style={{ backgroundImage, backgroundPosition: "center 30%" }}
        >

            {/* Decorative ring � top right */}
            <div
                className="absolute top-[15%] right-[5%] w-24 h-24 rounded-full border-4 border-[#1F7A63] opacity-10 animate-pulse"
                style={{ animationDuration: "4s" }}
            />
            {/* Floating blob � bottom left */}
            <div
                className="absolute bottom-[18%] left-[3%] w-16 h-16 bg-[#FFC857] opacity-8 rounded-[60%_40%_70%_30%]"
                style={{ animation: "float 7s ease-in-out infinite" }}
            />
            {/* Small accent dot */}
            <div
                className="absolute top-[60%] left-[40%] w-6 h-6 rounded-full bg-[#1F7A63] opacity-10"
                style={{ animation: "float 9s ease-in-out infinite reverse" }}
            />

            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-28 text-center">

                {/* Eyebrow badge */}
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full" style={{ background: "rgba(200,169,106,0.15)", border: "1px solid rgba(200,169,106,0.35)" }}>
                    {isCommercial ? (
                        <Building className="w-4 h-4" style={{ color: "#FFC857" }} />
                    ) : (
                        <Home className="w-4 h-4" style={{ color: "#FFC857" }} />
                    )}
                    <span className="text-[0.78rem] font-semibold tracking-widest uppercase" style={{ color: "#FFC857" }}>{badgeText}</span>
                </div>

                <h1
                    className="text-white mb-6"
                    style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "clamp(1.75rem, 2.8vw, 2.7rem)",
                        fontWeight: 800,
                        lineHeight: "1.18",
                        letterSpacing: "-0.01em",
                        textShadow: "0 2px 20px rgba(0,0,0,0.85), 0 1px 6px rgba(0,0,0,0.9)",
                    }}
                >
                    {title}
                    <span
                        className="block mt-2"
                        style={{
                            color: "#FFC857",
                            fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
                            fontWeight: 400,
                        }}
                    >
                        {subtitle}
                    </span>
                </h1>

                {/* Divider */}
                <div className="flex items-center justify-center gap-3 mb-7">
                    <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
                    <Sparkles className="w-4 h-4" style={{ color: "#FFC857" }} />
                    <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.2)" }} />
                </div>

                <p
                    className="mb-10 max-w-2xl mx-auto"
                    style={{
                        fontFamily: "'Roboto', sans-serif",
                        fontSize: "1.05rem",
                        fontWeight: 400,
                        lineHeight: "1.75",
                        color: "rgba(255,255,255,0.82)",
                    }}
                >
                    A deep clean isn't a regular service � it's a full reset. We tackle every surface regular cleaners skip: behind appliances, inside cupboards, grout lines, vents, and every neglected corner. Ideal after moving in, before a big event, or when the space simply needs a serious restart.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                    <Link
                        to="/get-quote"
                        className="inline-flex items-center justify-center font-bold text-[1rem] px-10 py-4 text-[#1F7A63] transition-all duration-300 shadow-lg"
                        style={{
                            background: "#FFC857",
                            borderRadius: "20px 5px 20px 5px",
                            boxShadow: "0 4px 24px rgba(200,169,106,0.35)",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "#E6A820";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                            (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 24px rgba(184,149,74,0.4)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "#FFC857";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                            (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 24px rgba(200,169,106,0.35)";
                        }}
                    >
                        See Instant Pricing
                    </Link>
                    <a
                        href="tel:03148932631"
                        className="inline-flex items-center justify-center font-bold text-[1rem] px-10 py-4 text-white transition-all duration-300"
                        style={{
                            border: "2px solid rgba(255,255,255,0.55)",
                            borderRadius: "20px 5px 20px 5px",
                            background: "rgba(255,255,255,0.07)",
                            backdropFilter: "blur(8px)",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.16)";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "5px 20px 5px 20px";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)";
                            (e.currentTarget as HTMLAnchorElement).style.borderRadius = "20px 5px 20px 5px";
                        }}
                    >
                        <Phone className="mr-2 h-5 w-5" />
                        Call 03148932631
                    </a>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mx-auto">
                    {[
                        { icon: Calendar, primary: "12+ Years", secondary: "of Experience" },
                        { icon: Shield, primary: "Licensed & Insured", secondary: "Fully Covered" },
                        { icon: Star, primary: "4.9? Rated", secondary: "Google Reviews" },
                        { icon: Briefcase, primary: "500+ Businesses", secondary: "Served" },
                    ].map(({ icon: Icon, primary, secondary }) => (
                        <div
                            key={primary}
                            className="flex flex-col items-center text-center rounded-xl p-3 transition-all duration-300 hover:scale-105"
                            style={{
                                background: "rgba(255,255,255,0.08)",
                                backdropFilter: "blur(10px)",
                                border: "1px solid rgba(255,255,255,0.14)",
                            }}
                        >
                            <Icon className="w-4 h-4 mb-1.5" style={{ color: "#FFC857" }} />
                            <span className="text-[0.78rem] font-bold" style={{ color: "#FFC857" }}>{primary}</span>
                            <span className="text-[0.68rem] mt-0.5 leading-snug" style={{ color: "rgba(255,255,255,0.65)" }}>{secondary}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Wave bottom */}
            <div className="absolute bottom-[-2px] left-0 right-0 z-10" style={{ lineHeight: 0 }}>
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none" style={{ width: "100%", height: 70, display: "block" }}>
                    <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="white" />
                </svg>
            </div>
        </section>
    );
};

export default DeepCleaningHeroSection;
