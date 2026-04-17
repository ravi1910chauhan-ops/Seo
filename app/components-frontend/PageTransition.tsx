"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionLoader({
  children,
  delay = 0,
  animation = "curtain",
}: {
  children: React.ReactNode;
  delay?: number;
  animation?: "curtain" | "fade" | "slide" | "reveal";
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const section = sectionRef.current;
    const overlay = overlayRef.current;

    // Initial state
    gsap.set(section, { opacity: 0 });
    if (overlay) {
      gsap.set(overlay, { yPercent: 100 });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "top 20%",
        toggleActions: "play none none none",
      },
      delay,
    });

    switch (animation) {
      case "curtain":
        tl.to(overlay, {
          yPercent: 0,
          duration: 0.6,
          ease: "expo.out",
        })
          .to(section, {
            opacity: 1,
            duration: 0.4,
          }, "-=0.3")
          .to(overlay, {
            yPercent: -100,
            duration: 0.6,
            ease: "expo.in",
          });
        break;

      case "fade":
        tl.to(section, {
          opacity: 1,
          duration: 1,
          ease: "power2.out",
        });
        break;

      case "slide":
        gsap.set(section, { y: 60, opacity: 0 });
        tl.to(section, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        });
        break;

      case "reveal":
        gsap.set(section, { clipPath: "inset(0 0 100% 0)", opacity: 1 });
        tl.to(section, {
          clipPath: "inset(0 0 0% 0)",
          duration: 1,
          ease: "expo.out",
        });
        break;
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [delay, animation]);

  return (
    <div className="relative overflow-hidden">
      <div ref={sectionRef}>
        {children}
      </div>
      {animation === "curtain" && (
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-zinc-800 pointer-events-none z-10"
        />
      )}
    </div>
  );
}

// Example usage component
export function SectionLoaderDemo() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="container mx-auto px-6 py-20 space-y-32">
        {/* Hero - no animation */}
        <section className="h-screen flex items-center justify-center">
          <h1 className="text-6xl font-bold">Scroll Down</h1>
        </section>

        {/* Curtain animation */}
        <SectionLoader animation="curtain" delay={0}>
          <section className="min-h-[60vh] bg-zinc-900 rounded-3xl p-12 flex items-center justify-center">
            <div className="max-w-2xl text-center">
              <h2 className="text-5xl font-bold mb-6">Curtain Reveal</h2>
              <p className="text-xl text-zinc-400">
                A dramatic curtain sweeps across revealing the content with style
              </p>
            </div>
          </section>
        </SectionLoader>

        {/* Fade animation */}
        <SectionLoader animation="fade" delay={0.2}>
          <section className="min-h-[60vh] bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl p-12 flex items-center justify-center">
            <div className="max-w-2xl text-center">
              <h2 className="text-5xl font-bold mb-6">Smooth Fade</h2>
              <p className="text-xl text-blue-200">
                Classic fade-in effect for elegant content presentation
              </p>
            </div>
          </section>
        </SectionLoader>

        {/* Slide animation */}
        <SectionLoader animation="slide" delay={0.1}>
          <section className="min-h-[60vh] bg-gradient-to-br from-emerald-900 to-teal-900 rounded-3xl p-12 flex items-center justify-center">
            <div className="max-w-2xl text-center">
              <h2 className="text-5xl font-bold mb-6">Slide Up</h2>
              <p className="text-xl text-emerald-200">
                Content slides gracefully into view from below
              </p>
            </div>
          </section>
        </SectionLoader>

        {/* Reveal animation */}
        <SectionLoader animation="reveal" delay={0}>
          <section className="min-h-[60vh] bg-gradient-to-br from-orange-900 to-red-900 rounded-3xl p-12 flex items-center justify-center">
            <div className="max-w-2xl text-center">
              <h2 className="text-5xl font-bold mb-6">Clip Reveal</h2>
              <p className="text-xl text-orange-200">
                Modern clip-path reveal from bottom to top
              </p>
            </div>
          </section>
        </SectionLoader>

        {/* Grid of cards with staggered delays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[0, 0.1, 0.2].map((delay, i) => (
            <SectionLoader key={i} animation="fade" delay={delay}>
              <div className="bg-zinc-900 rounded-2xl p-8 h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-2xl font-bold mb-2">Card {i + 1}</h3>
                  <p className="text-zinc-400">Staggered animation</p>
                </div>
              </div>
            </SectionLoader>
          ))}
        </div>

        {/* Final section */}
        <section className="h-screen flex items-center justify-center">
          <h2 className="text-4xl font-bold text-zinc-600">End of Demo</h2>
        </section>
      </div>
    </div>
  );
}