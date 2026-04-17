"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About Us", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Testimonial", href: "/testimonial" },
  { name: "Blogs", href: "/blogs" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  /* Scroll direction logic */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current < 80) setShowNavbar(true);
      else if (current > lastScrollY && !open) setShowNavbar(false);
      else setShowNavbar(true);

      setScrolled(current > 20);
      setLastScrollY(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, open]);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <header
        className={`
          fixed top-0 left-0 z-50 w-screen
          px-2 sm:px-3 pt-2 sm:pt-3 lg:pt-6
          overflow-hidden
          transition-transform duration-500 ease-in-out
          ${showNavbar ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <nav
          className={`
            mx-auto flex items-center justify-between
            w-full max-w-[1400px]
            h-12 sm:h-14 md:h-16 lg:h-20
            px-2.5 sm:px-4 md:px-6
            rounded-lg sm:rounded-xl lg:rounded-2xl
            border border-white/10
            backdrop-blur-xl
            transition-all duration-300
            ${
              scrolled
                ? "bg-white/10 shadow-[0_0_35px_rgba(61,212,126,0.25)]"
                : "bg-white/5 shadow-[0_0_25px_rgba(61,212,126,0.15)]"
            }
          `}
        >
          {/* LOGO */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/assets/logo.png"
              alt="Logo"
              width={240}
              height={70}
              priority
              className="
                h-auto
                w-[100px]
                sm:w-[130px]
                md:w-[160px]
                lg:w-[200px]
                xl:w-[220px]
              "
            />
          </Link>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className={`text-[15px] xl:text-[17px] font-medium transition-all duration-300 ${
                      active
                        ? "text-[#3DD47E]"
                        : "text-white hover:text-[#3DD47E]"
                    }`}
                  >
                    {link.name}
                  </Link>
                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-[#3DD47E] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </li>
              );
            })}
          </ul>

          {/* DESKTOP CTA */}
          <Link
            href="/contact-us"
            className="hidden lg:inline-flex rounded-full px-5 py-2.5 xl:px-6 xl:py-3 text-[14px] xl:text-[16px] font-semibold text-black bg-[#3DD47E]
              shadow-[0_6px_18px_rgba(61,212,126,0.25)]
              hover:shadow-[0_8px_22px_rgba(61,212,126,0.35)]
              hover:scale-[1.02]
              active:scale-[0.98]
              transition-all duration-300"
          >
            Contact Us
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/25 transition text-white"
            aria-label="Open menu"
          >
            <Menu size={18} className="sm:w-5 sm:h-5" />
          </button>
        </nav>
      </header>

      {/* ===== MOBILE MENU ===== */}
      <div
        className={`fixed inset-0 z-[60] bg-black/80 backdrop-blur-2xl transition-transform duration-300 overflow-hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* CLOSE */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/25 transition text-white"
          aria-label="Close menu"
        >
          <X size={18} className="sm:w-5 sm:h-5" />
        </button>

        {/* CONTENT */}
        <div className="flex h-full w-full flex-col items-center justify-center gap-5 sm:gap-7 md:gap-10 px-4 text-center overflow-y-auto">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-semibold transition-all
                  text-[22px] sm:text-[26px] md:text-[30px]
                  ${
                    active
                      ? "text-[#3DD47E]"
                      : "text-white hover:text-[#3DD47E] active:text-[#3DD47E]/80"
                  }
                `}
              >
                {link.name}
              </Link>
            );
          })}

          {/* MOBILE CTA */}
          <Link
            href="/contact-us"
            onClick={() => setOpen(false)}
            className="mt-3 sm:mt-4 inline-flex rounded-full px-6 py-2.5 sm:px-7 sm:py-3 text-[15px] sm:text-[16px] md:text-[18px] font-semibold text-black bg-[#3DD47E]
              shadow-[0_0_30px_rgba(61,212,126,0.6)] 
              hover:shadow-[0_0_40px_rgba(61,212,126,0.7)]
              active:scale-[0.95]
              transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* CUSTOM STYLES */}
      <style jsx global>{`
        @media (max-width: 374px) {
          nav {
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }
        }
      `}</style>
    </>
  );
}