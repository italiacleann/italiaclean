import { useState } from "react";

// -- Brand Colors --------------------------------------------------------------
export const BRAND = {
  navy: "#1F7A63",
  navyDark: "#0a1d35",
  navyMid: "#1F7A63",
  green: "#1F7A63",
  greenHover: "#10365c",
  orange: "#FFC857",
  orangeHover: "#d4840f",
  text: "#5a7090",
  lightBg: "#F0FAF6",
};

// -- Wave Dividers --------------------------------------------------------------
export const WaveDown = ({ from = "white", to = "#1F7A63" }: { from?: string; to?: string }) => (
  <div style={{ lineHeight: 0, background: from }}>
    <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none" style={{ width: "100%", height: 60, display: "block" }}>
      <path d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1380,18 1440,36 L1440,72 L0,72 Z" fill={to} />
    </svg>
  </div>
);

export const WaveUp = ({ from = "#1F7A63", to = "white" }: { from?: string; to?: string }) => (
  <div style={{ lineHeight: 0, background: from }}>
    <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none" style={{ width: "100%", height: 60, display: "block" }}>
      <path d="M0,36 C180,0 360,72 540,36 C720,0 900,72 1080,36 C1260,0 1380,54 1440,36 L1440,72 L0,72 Z" fill={to} />
    </svg>
  </div>
);

export const WaveSoft = ({ from = "#F0FAF6", to = "white" }: { from?: string; to?: string }) => (
  <div style={{ lineHeight: 0, background: from }}>
    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none" style={{ width: "100%", height: 50, display: "block" }}>
      <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill={to} />
    </svg>
  </div>
);

// -- Leaf Button ----------------------------------------------------------------
// The signature morphing-corner button from the brand design system
export const LeafBtn = ({
  onClick, href, children, size = "md", color = "green", className = "", type = "button"
}: {
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  color?: "green" | "orange" | "navy";
  className?: string;
  type?: "button" | "submit";
}) => {
  const sizes = {
    sm: "px-5 py-2.5 text-[0.8rem]",
    md: "px-7 py-3 text-[0.88rem]",
    lg: "px-9 py-3.5 text-[0.95rem]",
  };
  const colors = {
    green: { bg: "#1F7A63", hover: "#0f2419" },
    orange: { bg: "#FFC857", hover: "#d4840f" },
    navy: { bg: "#1F7A63", hover: "#0f2419" },
  };
  const c = colors[color];
  const [hovered, setHovered] = useState(false);
  const style: React.CSSProperties = {
    background: hovered ? c.hover : c.bg,
    color: "#fff",
    borderRadius: hovered ? "5px 20px 5px 20px" : "20px 5px 20px 5px",
    transition: "all 0.3s ease",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    border: "none",
    textDecoration: "none",
  };
  if (href) return (
    <a href={href} style={style} className={`${sizes[size]} ${className}`}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {children}
    </a>
  );
  return (
    <button type={type} onClick={onClick} style={style} className={`${sizes[size]} ${className}`}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {children}
    </button>
  );
};

// -- Section Heading -----------------------------------------------------------
// Consistent label + heading + subtext pattern across the site
export const SectionHeading = ({
  label, title, subtitle, light = false, className = ""
}: {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) => (
  <div className={`text-center mb-12 md:mb-16 ${className}`}>
    {label && (
      <p className="text-[0.72rem] font-bold uppercase tracking-wider mb-3"
        style={{ fontFamily: "'Roboto', sans-serif", color: light ? "rgba(255,255,255,0.6)" : "#1F7A63" }}>
        {label}
      </p>
    )}
    <h2
      className="font-extrabold mb-3 leading-tight"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)",
        color: light ? "#ffffff" : "#1F7A63",
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p className="text-[0.95rem] max-w-2xl mx-auto leading-relaxed"
        style={{ fontFamily: "'Roboto', sans-serif", color: light ? "rgba(255,255,255,0.75)" : "#5a7090" }}>
        {subtitle}
      </p>
    )}
  </div>
);
