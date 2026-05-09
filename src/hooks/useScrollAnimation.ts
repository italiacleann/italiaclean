import { useEffect } from "react";

/**
 * Observes all `.landing-animate` elements and toggles `is-visible`
 * when they enter the viewport (threshold 0.15). Runs once on mount.
 */
export function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".landing-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
