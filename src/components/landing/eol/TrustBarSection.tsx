import { Shield, Award, Leaf, ThumbsUp, MapPin } from "lucide-react";

const items = [
  { icon: Award, label: "Real Estate Approved" },
  { icon: Shield, label: "Fully Insured" },
  { icon: Leaf, label: "Eco-Friendly Products" },
  { icon: ThumbsUp, label: "Satisfaction Guaranteed" },
  { icon: MapPin, label: "local expert in Italy" },
];

export function TrustBarSection() {
  return (
    <section className="relative bg-gradient-to-r from-[#0f1d3d] via-[#1e3a8a] to-[#0f1d3d] py-5 overflow-hidden">
      {/* Subtle shimmer overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 8s linear infinite",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-3">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center">
            <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                <item.icon className="h-3.5 w-3.5 text-[#fbbf24]" />
              </div>
              <span>{item.label}</span>
            </div>
            {i < items.length - 1 && (
              <div className="hidden sm:block w-px h-4 bg-white/15 ml-3 sm:ml-4" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
