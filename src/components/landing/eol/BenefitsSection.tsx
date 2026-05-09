import { DollarSign, CreditCard, FileCheck, Calendar } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Fixed Prices, No Surprises",
    description:
      "The price you see is the price you pay. No hourly rates, no surprise add-ons. Our end of lease cleaning services come with upfront fixed pricing.",
    accent: "from-[#1F7A63] to-[#1F7A63]",
  },
  {
    icon: CreditCard,
    title: "No Payment Today",
    description:
      "We don't charge you online. Book your professional end of lease cleaning, we call to confirm, and you pay after the job is done.",
    accent: "from-[#1F7A63] to-[#1F7A63]",
  },
  {
    icon: FileCheck,
    title: "Bond Back Focused",
    description:
      "Our house bond cleaning checklist is built around real estate inspection standards. Professional bond cleaners who know exactly what agents look for.",
    accent: "from-[#E6A820] to-[#FFC857]",
  },
  {
    icon: Calendar,
    title: "7-Day Availability",
    description:
      "We clean every day including weekends across Italy. Book your end of tenancy house cleaning as little as 24 hours in advance.",
    accent: "from-[#7c3aed] to-[#8b5cf6]",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F0EBD8]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header — keyword: professional end of lease cleaning */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Why Italia Clean
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Why Italy Renters Choose Italia Clean
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Professional cleaning services end of tenancy — trusted by thousands of Italy renters for reliable, inspection-ready results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`landing-animate landing-stagger-${i + 1} group relative bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1.5 transition-all duration-500 p-7 border border-gray-100/80 overflow-hidden`}
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${b.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${b.accent} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <b.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="text-[17px] font-bold text-[#0f172a] mb-2.5 leading-snug">
                {b.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-[14px]">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
