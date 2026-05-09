import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import logoImage from "/logo.png";

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_30px_rgba(0,0,0,0.04)] border-b border-gray-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5">
        <Link to="/" aria-label="Italia Clean Home" className="flex items-center gap-3">
          <img
            src={logoImage}
            alt="Italia Clean Cleaning"
            className={`w-auto transition-all duration-300 ${scrolled ? "h-12 sm:h-14" : "h-16 sm:h-20"}`}
          />
        </Link>

        <a
          href="tel:03148932631"
          className={`inline-flex items-center gap-2.5 rounded-full font-bold transition-all duration-300 ${
            scrolled
              ? "bg-[#1F7A63] text-white hover:bg-[#1e3a8a] shadow-lg shadow-[#1F7A63]/20 px-6 py-2.5 text-sm"
              : "bg-white/15 backdrop-blur-md text-white border border-white/25 hover:bg-white/25 px-6 py-3 text-sm"
          }`}
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">03148932631</span>
          <span className="sm:hidden">Call Now</span>
        </a>
      </div>
    </header>
  );
}
