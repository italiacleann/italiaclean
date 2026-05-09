import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Chen",
    suburb: "Modena",
    text: "Got my full $2,800 bond back thanks to Italia Clean. The team was thorough, professional, and the place looked brand new. Highly recommend!",
    color: "bg-[#F0FAF6]0",
  },
  {
    name: "Raj Patel",
    suburb: "Bologna",
    text: "Booked same-day for an urgent move-out. They came within 4 hours and did an incredible job. Real estate agent was impressed!",
    color: "bg-[#1F7A63]",
  },
  {
    name: "Emily Thompson",
    suburb: "Venice",
    text: "Best end of lease clean I've had in 3 moves. They even cleaned inside the oven and rangehood. 100% bond back, no questions asked.",
    color: "bg-violet-500",
  },
  {
    name: "Mohammad Al-Hassan",
    suburb: "Pisa",
    text: "The instant pricing was spot on — no hidden costs. The team arrived on time and left the apartment spotless. Real estate signed off immediately.",
    color: "bg-amber-500",
  },
  {
    name: "Jessica Nguyen",
    suburb: "Padua",
    text: "I was stressed about the inspection, but Italia Clean handled everything. Carpets, windows, bathrooms — all perfect. Bond returned in full!",
    color: "bg-rose-500",
  },
  {
    name: "Dimitri Papadopoulos",
    suburb: "Siena",
    text: "Used them twice now for bond cleans. Both times I got my full bond back. Their checklist is exactly what real estate agents look for.",
    color: "bg-cyan-500",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-[#F0FAF6]/60 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-64 h-64 bg-amber-50/50 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Trusted by Italy Renters
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            5,000+ successful bond cleans and counting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`landing-animate landing-stagger-${(i % 4) + 1} group relative bg-white rounded-2xl p-7 border border-gray-100/80 shadow-[0_1px_3px_rgba(0,0,0,0.03),0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-500`}
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-[#1F7A63]/8 mb-3 -scale-x-100" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 text-[#FFC857] fill-[#FFC857]"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-[1.7] text-[15px] mb-6">
                "{r.text}"
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-5" />

              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0f172a] flex items-center gap-1.5">
                    {r.name}
                    {/* Verified badge */}
                    <svg className="w-4 h-4 text-[#1F7A63]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="text-xs text-gray-400 font-medium">{r.suburb}, Italy</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
