import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";

const ResidentialCtaSection = () => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1F7A63] text-white relative overflow-hidden">
            {/* Decorative Blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1F7A63] opacity-30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1F7A63] opacity-20 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <span
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-4"
                    style={{ background: "rgba(142,198,63,0.14)", border: "1px solid rgba(142,198,63,0.38)", color: "#c5e87a" }}
                >
                    <Calendar className="w-3.5 h-3.5" /> Book Your Clean
                </span>

                <h2 className="text-white font-extrabold mb-3" style={{ fontSize: "clamp(1.9rem, 3vw, 2.8rem)" }}>
                    Ready for a Spotless, Health-First Home?
                </h2>

                <p
                    className="text-[0.9rem] max-w-2xl mx-auto leading-relaxed mb-10"
                    style={{ color: "rgba(255,255,255,0.72)" }}
                >
                    Join hundreds of satisfied Italy families who trust Italia Clean for their home cleaning needs.
                </p>

                <Link
                    to="/get-quote"
                    className="inline-flex items-center justify-center bg-[#1F7A63] text-[#ffffff] font-bold text-[1.1rem] px-10 py-4 shadow-[0_8px_25px_rgba(142,198,63,0.3)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(142,198,63,0.4)] transition-all duration-300"
                    style={{ borderRadius: "20px 5px 20px 5px" }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderRadius = "5px 20px 5px 20px";
                        e.currentTarget.style.background = "#ffffff";
                        e.currentTarget.style.color = "#1F7A63";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderRadius = "20px 5px 20px 5px";
                        e.currentTarget.style.background = "#1F7A63";
                        e.currentTarget.style.color = "#ffffff";
                    }}
                >
                    See Instant Pricing
                </Link>
            </div>
        </section>
    );
};

export default ResidentialCtaSection;
