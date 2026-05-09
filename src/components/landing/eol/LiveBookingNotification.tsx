import { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";

const notifications = [
  { text: "12 end of lease cleans booked this week in Italy", icon: "📈" },
  { text: "Bond back guarantee claimed 3 times today — all passed", icon: "✅" },
  { text: "Same-day booking available — limited slots remaining", icon: "⚡" },
  { text: "5,000+ Italy renters have trusted Italia Clean", icon: "🏠" },
  { text: "Average bond inspection pass rate: 98%", icon: "🎯" },
];

interface LiveBookingNotificationProps {
  /** Service label shown in the notification text */
  serviceLabel?: string;
}

export function LiveBookingNotification({ serviceLabel: _serviceLabel = "end of lease cleaning" }: LiveBookingNotificationProps) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const showNotification = useCallback(() => {
    if (count >= notifications.length) return;
    setCurrent(count);
    setVisible(true);
    setCount((c) => c + 1);
    setTimeout(() => setVisible(false), 5000);
  }, [count]);

  useEffect(() => {
    const initial = setTimeout(showNotification, 8000);
    return () => clearTimeout(initial);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!visible && count > 0 && count < notifications.length) {
      const delay = 35000 + Math.random() * 15000;
      const timer = setTimeout(showNotification, delay);
      return () => clearTimeout(timer);
    }
  }, [visible, count, showNotification]);

  if (!visible && count === 0) return null;

  const n = notifications[current];

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[70]"
      style={{
        animation: visible ? "slide-in-top 0.4s ease-out forwards" : "slide-out-top 0.3s ease-in forwards",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="bg-[#0f172a]/95 backdrop-blur-xl text-white px-4 py-2.5">
        <div className="max-w-3xl mx-auto flex items-center justify-center gap-3 text-sm">
          {/* Icon */}
          <span className="text-base shrink-0">{n.icon}</span>

          <p className="text-white/90 text-[13px] font-medium">
            {n.text}
          </p>

          <button
            onClick={() => setVisible(false)}
            className="ml-auto text-white/40 hover:text-white/80 transition-colors shrink-0"
            aria-label="Dismiss"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
