import { useState, useEffect } from "react";

interface MobileStickyBarProps {
  price?: number;
}

export function MobileStickyBar({ price }: MobileStickyBarProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-[0_-4px_30px_rgba(0,0,0,0.08)]"
      style={{ animation: "slide-in-bottom 0.3s ease-out" }}
    >
      <div className="flex items-center justify-between px-5 py-3.5 max-w-lg mx-auto">
        <div>
          {price && price > 0 ? (
            <>
              <span className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">From</span>
              <span className="block text-xl font-extrabold text-[#1F7A63] tracking-tight">
                ${price}
              </span>
            </>
          ) : (
            <div>
              <span className="text-sm font-bold text-[#0f172a]">
                Get your instant price
              </span>
              <span className="block text-[11px] text-gray-400 font-medium">No obligation</span>
            </div>
          )}
        </div>

        <a
          href="#instant-quote"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#1F7A63] to-[#1F7A63] hover:from-[#166B54] hover:to-[#1F7A63] text-white font-bold text-sm px-7 py-3 shadow-lg shadow-[#1F7A63]/20 transition-all duration-200"
        >
          See Instant Price
        </a>
      </div>
    </div>
  );
}
