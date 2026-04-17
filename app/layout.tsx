"use client";

import "./globals.css";
import { Rubik } from "next/font/google";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import ScrollToTop from "./components-frontend/ScrollToTop";
import { Toaster } from "react-hot-toast";
import PageTransition from "./components-frontend/PageTransition";
import Loader from "./components-frontend/Loader";
// app/layout.tsx
import "bootstrap-icons/font/bootstrap-icons.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // useEffect(() => {
  //   const lenis = new Lenis({
  //     lerp: 0.04,           // smoothness (0.05–0.1 ideal)
  //     wheelMultiplier: 1,
  //     touchMultiplier: 1,
  //   });

  //   const raf = (time: number) => {
  //     lenis.raf(time);
  //     requestAnimationFrame(raf);
  //   };

  //   requestAnimationFrame(raf);

  //   return () => {
  //     lenis.destroy();
  //   };
  // }, []);

  return (
    <html lang="en">
      <body
        className={`${rubik.className} bg-[#0D0D0D] text-white min-h-screen`}
      >
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#131313",
              color: "#fff",
              border: "1px solid #2A2A2A",
            },
          }}
        />
        <ScrollToTop />
      </body>
    </html>
  );
}
