import { useState, useEffect, useCallback } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Sarah Thompson",
    location: "Florence",
    rating: 5,
    text: "Exceptional service! Left my home absolutely spotless. The team was professional and thorough from start to finish. Couldn't be happier with the result.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Chen",
    location: "Rome",
    rating: 5,
    text: "Best commercial cleaning in Italy. Highly recommended! My office has never looked this good. The attention to detail was truly outstanding.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emma Wilson",
    location: "Venice",
    rating: 5,
    text: "Reliable, efficient, and great attention to detail. They transformed my place completely. I will never use another cleaning company again.",
    avatar: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    name: "David Kim",
    location: "Bologna",
    rating: 5,
    text: "Got my full bond back thanks to Italia Clean! The end-of-lease clean was absolutely perfect. Highly professional team from start to finish.",
    avatar: "https://randomuser.me/api/portraits/men/35.jpg",
  },
  {
    name: "Jessica Park",
    location: "Verona",
    rating: 5,
    text: "The team was punctual, professional and so thorough. My home has never felt so fresh and clean. Absolutely love this service every time.",
    avatar: "https://randomuser.me/api/portraits/women/60.jpg",
  },
  {
    name: "Thomas Brown",
    location: "Padua",
    rating: 5,
    text: "Spotless results every single time. Absolutely love this team — worth every cent! They are the gold standard for cleaning in Italy.",
    avatar: "https://randomuser.me/api/portraits/men/40.jpg",
  },
  {
    name: "Lily Nguyen",
    location: "Siena",
    rating: 5,
    text: "My carpets look brand new. The steam cleaning was incredible — no stains left behind at all. Will definitely be a returning customer.",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
  },
  {
    name: "James O'Brien",
    location: "Pisa",
    rating: 5,
    text: "Professional, eco-friendly and super effective. Will keep booking Italia Clean again and again. Simply the best cleaning service in Italy.",
    avatar: "https://randomuser.me/api/portraits/men/55.jpg",
  },
];

const CARD_H = 300; // px — fixed card body height (excluding avatar overlap)

const ReviewCard = ({ review, isCenter }: { review: typeof reviews[0]; isCenter: boolean }) => (
  <div className="flex flex-col items-center flex-shrink-0" style={{ width: "100%" }}>
    {/* Avatar — fixed 80×80, floats above card */}
    <div
      className="w-20 h-20 rounded-full overflow-hidden shadow-lg flex-shrink-0"
      style={{
        border: `4px solid ${isCenter ? "#FFC857" : "#ffffff"}`,
        marginBottom: -40,
        zIndex: 10,
        position: "relative",
      }}
    >
      <img
        src={review.avatar}
        alt={review.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          const el = e.currentTarget;
          el.style.display = "none";
          const parent = el.parentElement;
          if (parent) {
            parent.style.background = isCenter ? "#FFC857" : "#1F7A63";
            parent.innerHTML = `<span style="color:#fff;font-size:1.1rem;font-weight:800;display:flex;align-items:center;justify-content:center;width:100%;height:100%">${review.name.split(" ").map((n) => n[0]).join("")}</span>`;
          }
        }}
      />
    </div>

    {/* Card body — fixed height */}
    <div
      className="w-full rounded-2xl flex flex-col items-center text-center border"
      style={{
        height: CARD_H,
        paddingTop: 52,
        paddingBottom: 24,
        paddingLeft: 24,
        paddingRight: 24,
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(14px)",
        borderColor: isCenter ? "rgba(255,200,87,0.35)" : "rgba(255,255,255,0.12)",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Name — 1 line */}
      <p
        className="font-extrabold uppercase tracking-wider text-white"
        style={{ fontSize: "0.82rem", lineHeight: "1.2", marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}
      >
        {review.name}
      </p>

      {/* Location — 1 line */}
      <p
        style={{ color: "#FFC857", fontSize: "0.72rem", lineHeight: "1.2", marginBottom: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}
      >
        {review.location}
      </p>

      {/* Stars — fixed row */}
      <div className="flex items-center justify-center gap-0.5" style={{ marginBottom: 12, flexShrink: 0 }}>
        {[...Array(review.rating)].map((_, j) => (
          <Star key={j} className="w-3.5 h-3.5 fill-[#FFC857] stroke-[#FFC857]" />
        ))}
      </div>

      {/* Divider */}
      <div style={{ width: 36, height: 2, borderRadius: 9999, background: "rgba(255,200,87,0.4)", marginBottom: 12, flexShrink: 0 }} />

      {/* Quote icon — fixed */}
      <Quote className="w-5 h-5 flex-shrink-0" style={{ color: "rgba(255,200,87,0.35)", marginBottom: 10 }} />

      {/* Review text — clamped to 3 lines, never changes height */}
      <p
        style={{
          color: "rgba(255,255,255,0.78)",
          fontSize: "0.88rem",
          lineHeight: "1.6",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          width: "100%",
        }}
      >
        {review.text}
      </p>
    </div>
  </div>
);

const ReviewsSection = () => {
  const [startIdx, setStartIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const total = reviews.length;

  const slide = useCallback(
    (dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setStartIdx((i) => (dir === "right" ? (i + 1) % total : (i - 1 + total) % total));
        setAnimating(false);
      }, 300);
    },
    [animating, total]
  );

  useEffect(() => {
    const id = setInterval(() => slide("right"), 5000);
    return () => clearInterval(id);
  }, [slide]);

  const visible = Array.from({ length: 3 }, (_, i) => ({
    ...reviews[(startIdx + i) % total],
    cardKey: (startIdx + i) % total,
  }));

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0f2419 0%, #1F7A63 38%, #1F7A63 62%, #7a5c1e 84%, #FFC857 100%)",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 pointer-events-none"
        style={{ background: "#FFC857", filter: "blur(100px)" }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 translate-y-1/2 pointer-events-none"
        style={{ background: "#FFC857", filter: "blur(100px)" }} />

      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-14 h-14 rounded-xl border-2 rotate-12 opacity-15 pointer-events-none"
        style={{ borderColor: "#FFC857" }} />
      <div className="absolute bottom-10 right-10 w-10 h-10 rounded-full border-2 opacity-15 pointer-events-none"
        style={{ borderColor: "#FFC857" }} />
      <div className="absolute top-1/2 right-8 w-7 h-7 rounded-md rotate-45 opacity-10 pointer-events-none"
        style={{ background: "#FFC857" }} />
      <div className="absolute top-1/2 left-8 w-5 h-5 rounded-md rotate-12 opacity-10 pointer-events-none"
        style={{ background: "#FFC857" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-bold uppercase tracking-[0.22em] mb-4"
            style={{ fontSize: "0.78rem", color: "#FFC857" }}>
            Testimonials
          </p>
          <h2
            className="font-extrabold mb-4 leading-tight text-white"
            style={{
              fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: "-0.01em",
            }}
          >
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#FFC857] stroke-[#FFC857]" />
            ))}
            <span className="font-bold ml-2" style={{ fontSize: "0.9rem", color: "#FFC857" }}>
              4.9 / 5
            </span>
          </div>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.65)", maxWidth: 480, margin: "0 auto" }}>
            Trusted by 1,500+ Italy homeowners and businesses.
          </p>
        </div>

        {/* Slider */}
        <div className="relative" style={{ paddingTop: 44 }}>
          {/* Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating
                ? `translateX(${direction === "right" ? "-16px" : "16px"})`
                : "translateX(0)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            {visible.map((review, i) => (
              <ReviewCard key={review.cardKey} review={review} isCenter={i === 1} />
            ))}
          </div>

          {/* Prev arrow */}
          <button
            onClick={() => slide("left")}
            aria-label="Previous testimonial"
            className="absolute -left-5 md:-left-8 w-11 h-11 rounded-full flex items-center justify-center shadow-lg border transition-all duration-200 hover:scale-110 focus:outline-none"
            style={{
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              borderColor: "rgba(255,255,255,0.2)",
              color: "#fff",
            }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next arrow */}
          <button
            onClick={() => slide("right")}
            aria-label="Next testimonial"
            className="absolute -right-5 md:-right-8 w-11 h-11 rounded-full flex items-center justify-center shadow-lg border transition-all duration-200 hover:scale-110 focus:outline-none"
            style={{
              top: "50%",
              transform: "translateY(-50%)",
              background: "#FFC857",
              backdropFilter: "blur(8px)",
              borderColor: "rgba(255,200,87,0.4)",
              color: "#1F7A63",
            }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection("right"); setStartIdx(i); }}
              aria-label={`Go to testimonial ${i + 1}`}
              className="rounded-full focus:outline-none"
              style={{
                width: i === startIdx ? 28 : 8,
                height: 8,
                background: i === startIdx ? "#FFC857" : "rgba(255,255,255,0.25)",
                transition: "width 0.3s ease, background 0.3s ease",
              }}
            />
          ))}
        </div>

        {/* Footer note */}
        <div className="text-center mt-8">
          <p style={{ fontSize: "0.82rem", color: "rgba(255,200,87,0.65)" }}>
            1,500+ five-star reviews across Google &amp; Facebook
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
