"use client";

import { useEffect } from "react";
import Script from "next/script";

export default function VantaGlobeBG() {
  useEffect(() => {
    const initVanta = () => {
      if (
        typeof window !== "undefined" &&
        (window as any).VANTA &&
        document.getElementById("vanta-bg")
      ) {
        (window as any).VANTA.GLOBE({
          el: "#vanta-bg",
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0x576457,
          backgroundColor: 0x1f1f22,
        });
      }
    };

    // small delay to ensure scripts loaded
    const timer = setTimeout(initVanta, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* THREE.JS */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"
        strategy="beforeInteractive"
      />

      {/* VANTA */}
      <Script
        src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js"
        strategy="afterInteractive"
      />

      {/* TARGET ELEMENT */}
      <div
        id="vanta-bg"
        className="absolute inset-0 -z-10"
      />
    </>
  );
}
