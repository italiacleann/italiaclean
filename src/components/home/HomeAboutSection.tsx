import { CheckCircle } from "lucide-react";
import { LeafBtn } from "@/components/ui/brand";

const missionPoints = [
  "Fully insured and professionally trained cleaners",
  "Health-first, eco-friendly products safe for families",
  "100% satisfaction guarantee on every clean",
  "Transparent fixed pricing — no hidden fees",
];

const storyPoints = [
  "Grown from a small family business to Italy's most trusted name",
  "12+ years delivering spotless results across Italian homes and businesses",
  "5,000+ five-star reviews from satisfied customers",
];

export const HomeAboutSection = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Row 1: Text left · Image right ────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

        {/* Text */}
        <div>
          <p
            className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#FFC857" }}
          >
            About Us
          </p>
          <h2
            className="font-extrabold leading-tight mb-6"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)",
              color: "#1F7A63",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Our Mission: Clean Homes,{" "}
            <span style={{ color: "#FFC857" }}>Happier Lives</span>
          </h2>
          <p
            className="leading-relaxed mb-8"
            style={{ fontSize: "1.05rem", color: "#5a7090", maxWidth: 480 }}
          >
            We believe every home and business in Italy deserves a spotless, healthy environment.
            That's why we combine professional-grade techniques with eco-conscious products —
            delivering results that protect your family and the planet.
          </p>

          <ul className="space-y-3 mb-10">
            {missionPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: "#1F7A63" }}
                />
                <span style={{ color: "#5a7090", fontSize: "0.95rem" }}>{point}</span>
              </li>
            ))}
          </ul>

          <LeafBtn href="/about" size="md" color="green">
            Learn More About Us
          </LeafBtn>
        </div>

        {/* Blob image — right */}
        <div className="relative flex justify-center">
          {/* Gold accent ring behind the image */}
          <div
            className="absolute"
            style={{
              width: "78%",
              aspectRatio: "1",
              borderRadius: "40% 60% 55% 45% / 55% 45% 60% 40%",
              border: "3px solid #FFC857",
              opacity: 0.35,
              top: "6%",
              right: "2%",
            }}
          />
          {/* Green blob behind */}
          <div
            className="absolute"
            style={{
              width: "60%",
              aspectRatio: "1",
              borderRadius: "50%",
              background: "#1F7A63",
              opacity: 0.07,
              bottom: "4%",
              left: "4%",
              filter: "blur(24px)",
            }}
          />
          {/* Image with organic shape */}
          <img
            src="/new/services.jpg"
            alt="Professional cleaning team at work in Italy"
            className="relative z-10 w-full object-cover shadow-2xl"
            style={{
              maxWidth: 460,
              aspectRatio: "4/5",
              borderRadius: "60% 40% 55% 45% / 50% 60% 40% 55%",
            }}
          />
          {/* Floating badge */}
          <div
            className="absolute z-20 bottom-6 left-4 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl"
            style={{ background: "#1F7A63" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-[#1F7A63] flex-shrink-0"
              style={{ background: "#FFC857", fontSize: "0.9rem" }}
            >
              12+
            </div>
            <div>
              <p className="text-white font-bold text-[0.85rem] leading-tight">Years of Excellence</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.72rem" }}>
                Trusted across Italy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-28">
        <div className="flex-1 h-px" style={{ background: "rgba(31,61,43,0.08)" }} />
        <div
          className="w-3 h-3 rounded-full flex-shrink-0"
          style={{ background: "#FFC857" }}
        />
        <div className="flex-1 h-px" style={{ background: "rgba(31,61,43,0.08)" }} />
      </div>

      {/* ── Row 2: Image left · Text right ────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* Blob image — left */}
        <div className="relative flex justify-center order-2 md:order-1">
          {/* Accent ring */}
          <div
            className="absolute"
            style={{
              width: "72%",
              aspectRatio: "1",
              borderRadius: "55% 45% 40% 60% / 45% 60% 40% 55%",
              border: "3px solid #1F7A63",
              opacity: 0.2,
              top: "8%",
              left: "4%",
            }}
          />
          <img
            src="/new/hero.jpg"
            alt="Our story — Italia Clean team"
            className="relative z-10 w-full object-cover shadow-2xl"
            style={{
              maxWidth: 460,
              aspectRatio: "4/5",
              borderRadius: "45% 55% 40% 60% / 60% 40% 55% 45%",
            }}
          />
          {/* Floating badge */}
          <div
            className="absolute z-20 bottom-6 right-4 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl"
            style={{ background: "#FFC857" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-white flex-shrink-0"
              style={{ background: "#1F7A63", fontSize: "0.9rem" }}
            >
              5k+
            </div>
            <div>
              <p className="font-bold text-[0.85rem] leading-tight" style={{ color: "#1F7A63" }}>
                Happy Customers
              </p>
              <p style={{ color: "rgba(31,61,43,0.6)", fontSize: "0.72rem" }}>
                Across Italy
              </p>
            </div>
          </div>
        </div>

        {/* Text — right */}
        <div className="order-1 md:order-2">
          <p
            className="text-[0.78rem] font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: "#FFC857" }}
          >
            Our Story
          </p>
          <h2
            className="font-extrabold leading-tight mb-6"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)",
              color: "#1F7A63",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            From Local Roots to{" "}
            <span style={{ color: "#FFC857" }}>Italy's Most Trusted</span>
          </h2>
          <p
            className="leading-relaxed mb-8"
            style={{ fontSize: "1.05rem", color: "#5a7090", maxWidth: 480 }}
          >
            What started as a small family operation has grown into Italy's most reliable cleaning service.
            Our journey began with a simple belief — every home deserves to be a sanctuary of
            cleanliness and comfort. Over 12+ years, we've built our reputation one satisfied
            customer at a time.
          </p>

          <ul className="space-y-3 mb-10">
            {storyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: "#FFC857" }}
                />
                <span style={{ color: "#5a7090", fontSize: "0.95rem" }}>{point}</span>
              </li>
            ))}
          </ul>

          <LeafBtn href="/get-quote" size="md" color="green">
            See Instant Pricing
          </LeafBtn>
        </div>
      </div>

    </div>
  </section>
);
