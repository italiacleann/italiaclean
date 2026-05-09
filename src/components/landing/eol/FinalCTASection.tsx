import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTASection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1d3d] via-[#1e3a8a] to-[#1F7A63]" />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1F7A63]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center text-white landing-animate">
        {/* Keyword: end of lease cleaning Italy */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight mb-7 leading-[1.1]">
          Ready to Secure Your Bond?
        </h2>
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-4 font-light">
          Get your instant quote for end of lease cleaning in Italy.
          No payment required today � book now, pay after the clean.
        </p>
        <p className="text-base text-white/50 leading-relaxed max-w-xl mx-auto mb-12">
          Professional end of lease cleaning services with a 7-day bond back guarantee.
          Trusted by 5,000+ Italy renters.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a href="#instant-quote">
            <Button
              size="lg"
              className="relative bg-gradient-to-r from-[#FFC857] to-[#E6A820] hover:from-[#E6A820] hover:to-[#9A7B3A] text-black font-bold text-lg px-12 py-7 rounded-xl shadow-[0_8px_30px_rgba(200,169,106,0.35)] hover:shadow-[0_12px_40px_rgba(200,169,106,0.45)] hover:scale-[1.03] transition-all duration-300"
            >
              Get My Instant Quote &rarr;
            </Button>
          </a>
          <a href="tel:03148932631">
            <Button
              size="lg"
              variant="outline"
              className="bg-white text-[#1F7A63] hover:bg-gray-50 font-bold text-lg px-12 py-7 rounded-xl border-2 border-white shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:scale-[1.03] transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call: 03148932631
            </Button>
          </a>
        </div>

        <p className="text-white/40 text-sm font-medium">
          Available 6am � 9pm, 7 Days a Week
        </p>
      </div>
    </section>
  );
}
