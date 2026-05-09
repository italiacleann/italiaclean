import { Phone, Shield, DollarSign, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-[center_top] sm:bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/EndOfLease_cleaning.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a180f]/[0.97] via-[#1F7A63]/95 to-[#1F7A63]/[0.96]" />
      </div>

      {/* Decorative floating orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#1F7A63]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-indigo-400/8 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
        {/* H1 � primary keyword target */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
          End of Lease Cleaning
          <span className="block mt-2 sm:mt-3">Italy</span>
          <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-[#FFC857] via-[#E5C992] to-[#FFC857] bg-clip-text text-transparent">
            Get Your Bond Back � Guaranteed
          </span>
        </h1>

        {/* Subheadline � secondary keywords woven in */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/85 font-normal leading-relaxed max-w-2xl mx-auto mb-5">
          Professional end of lease cleaning services trusted by Italy renters.
          See your exact price in 60 seconds � no hidden fees, no payment today.
        </p>
        <p className="text-base sm:text-lg text-white/60 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
          End of lease house cleaning, apartment cleaning, and bond cleaning � all covered by our 7-day bond back guarantee.
        </p>

        {/* Trust badges row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { icon: Shield, label: "7-Day Bond Back Guarantee" },
            { icon: DollarSign, label: "No Payment Required Today" },
            { icon: Clock, label: "Fixed Upfront Pricing" },
            { icon: Calendar, label: "Available 7 Days a Week" },
          ].map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white/95 shadow-lg shadow-black/5"
            >
              <badge.icon className="h-3.5 w-3.5 text-[#FFC857] flex-shrink-0" />
              {badge.label}
            </span>
          ))}
        </div>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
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
              className="bg-white/8 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#1F7A63] font-bold text-lg px-10 py-7 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:scale-[1.03] transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call: 03148932631
            </Button>
          </a>
        </div>

        {/* Phone availability */}
        <p className="text-white/50 text-sm font-medium">
          Available 6am � 9pm, 7 Days a Week
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/25 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce-gentle" />
        </div>
      </div>
    </section>
  );
}
