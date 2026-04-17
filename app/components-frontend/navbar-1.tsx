"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About Us", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Latest Work", href: "/latest-work" },
  { name: "Testimonial", href: "/testimonial" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  /* Lock scroll when menu open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      <header className="w-full bg-transparent relative z-50">
        <nav className="max-w-[1300px] mx-auto flex h-20 items-center justify-between px-4">

          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo.png"
              alt="HolisticSEO Logo"
              width={312}
              height={78}
              className="w-[180px] sm:w-[240px] lg:w-[312px] h-auto"
              priority
            />
          </Link>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className={`text-[18px] font-medium transition ${
                      active ? "text-[#3DD47E]" : "text-white"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 -bottom-2 h-[2px] bg-[#3DD47E] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* DESKTOP CTA */}
          <Link
            href="/contact-us"
            className="hidden lg:inline-flex rounded-[30px] bg-[#3DD47E] px-6 py-3 text-[18px] font-semibold text-black transition hover:opacity-90"
          >
            Contact Us
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-white"
            aria-label="Open menu"
          >
            <Menu size={30} />
          </button>
        </nav>
      </header>

      {/* FULL SCREEN MOBILE MENU */}
      <div
        className={`fixed inset-0 bg-[#0d0d0d] z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* CLOSE */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 text-white"
          aria-label="Close menu"
        >
          <X size={30} />
        </button>

        {/* MENU CONTENT */}
        <div className="flex flex-col items-center justify-center h-full gap-8 text-center px-4">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-[clamp(18px,6vw,28px)] font-semibold transition ${
                  active ? "text-[#3DD47E]" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* MOBILE CTA */}
          <Link
            href="/contact-us"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex rounded-[30px] bg-[#3DD47E] px-8 py-4 text-[clamp(16px,5vw,20px)] font-semibold text-black transition hover:opacity-90"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </>
  );
}
