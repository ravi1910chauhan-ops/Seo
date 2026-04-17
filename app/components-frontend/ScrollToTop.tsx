"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

return (
  <button
    onClick={scrollToTop}
    aria-label="Scroll to top"
    className={`
      fixed z-50
      bottom-[env(safe-area-inset-bottom,12px)]
      right-[env(safe-area-inset-right,12px)]
      max-w-[calc(100vw-16px)]
      overflow-hidden

      hidden sm:flex items-center justify-center
      rounded-full
      bg-white/10 backdrop-blur-md
      text-white
      shadow-lg

      transition-all duration-300 ease-out
      ${
        visible
          ? "opacity-100 scale-100 pointer-events-auto"
          : "opacity-0 scale-90 pointer-events-none"
      }

      w-9 h-9
      sm:w-11 sm:h-11
    `}
  >
    <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
  </button>
);

}
