import { Shield } from "lucide-react";

export function GuaranteeSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#F0FAF6]/60 to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F0EBD8]/30 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center landing-animate">
        {/* Shield icon */}
        <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-2xl bg-[#F0EBD8] mb-8">
          <Shield className="h-10 w-10 text-[#1F7A63]" />
        </div>

        {/* Keyword: end of lease bond cleaning, house bond cleaning */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-6">
          Our 7-Day Bond Back Guarantee
        </h2>

        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-6 max-w-2xl mx-auto">
          With our end of lease bond cleaning service, your bond is protected. If your property manager
          raises any cleaning issues within 7 days of your clean, we come back and re-clean the flagged
          areas at no extra cost. Just share the inspection report with us and we'll handle it.
        </p>

        <p className="text-lg sm:text-xl text-gray-900 font-semibold mb-4">
          No arguments. No extra charges. That's our promise.
        </p>

        <p className="text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
          Our professional bond cleaners have maintained a 98% first-time pass rate across Italy
          for over 12 years — that's why we can offer this guarantee with confidence.
        </p>
      </div>
    </section>
  );
}
