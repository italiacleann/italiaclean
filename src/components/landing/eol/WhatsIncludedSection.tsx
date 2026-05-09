import { CheckCircle } from "lucide-react";

const areas = [
  {
    title: "Kitchen",
    items: [
      "Oven & racks deep cleaned",
      "Rangehood & filters degreased",
      "Stovetop & drip trays scrubbed",
      "Cupboards inside & out wiped",
      "Sink & taps polished",
      "Benchtops & splashback cleaned",
    ],
  },
  {
    title: "Bathrooms",
    items: [
      "Shower screens descaled",
      "Tiles & grout scrubbed clean",
      "Toilet sanitised inside & out",
      "Vanity & mirror streak-free",
      "Floors mopped & dried",
      "Taps & fixtures polished",
    ],
  },
  {
    title: "Bedrooms & Living Areas",
    items: [
      "Wardrobes cleaned inside & out",
      "Skirting boards wiped down",
      "Light switches & power points",
      "Window sills & tracks cleaned",
      "Ceiling fans dust-free",
      "Fly screens wiped clean",
    ],
  },
  {
    title: "Throughout the Property",
    items: [
      "Walls spot cleaned throughout",
      "Cobwebs removed from all areas",
      "All floors vacuumed & mopped",
      "Doors & frames wiped clean",
      "Ledges & surfaces dusted",
      "Light fittings cleaned",
    ],
  },
];

export function WhatsIncludedSection() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F0FAF6]/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header — keyword: end of lease cleaning services */}
        <div className="text-center mb-14 sm:mb-18 landing-animate">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
            Full Cleaning Checklist
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
            Everything Covered for a Spotless Final Inspection
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Our professional end of lease cleaning services follow real estate inspection standards for every
            room — whether it's end of lease house cleaning or end of lease apartment cleaning, nothing gets missed.
          </p>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 landing-animate">
          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-gray-50 rounded-2xl p-6 sm:p-7 border border-gray-100"
            >
              <h3 className="text-lg font-bold text-[#0f172a] mb-4">{area.title}</h3>
              <ul className="space-y-2.5">
                {area.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#1F7A63] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Add-ons callout */}
        <div className="mt-10 landing-animate">
          <a
            href="#instant-quote"
            className="block max-w-2xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 text-center hover:bg-amber-100/70 transition-colors duration-200 group"
          >
            <p className="text-[15px] font-semibold text-amber-900">
              Carpet steam cleaning, exterior windows &amp; balcony cleaning available as add-ons
            </p>
            <p className="text-sm text-amber-700/80 mt-1">
              Select them in the quote calculator above{" "}
              <span className="inline-block group-hover:translate-x-0.5 transition-transform duration-200">&uarr;</span>
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
