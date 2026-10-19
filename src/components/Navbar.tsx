"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { getAssetPath } from "@/lib/assets";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#projects" },
  { name: "Writing", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so navbar slides in on load
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      // Scroll progress bar
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1), transform 0.5s cubic-bezier(0.16,1,0.3,1), background 0.3s ease, border-color 0.3s ease",
        }}
        className={`fixed top-0 inset-x-0 z-50 ${scrolled
          ? "bg-white/95 backdrop-blur-sm border-b border-ink-100 shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
          : "bg-transparent"
          }`}
      >
        {/* Scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] rounded-full"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--accent-red), var(--accent-blue))",
            transition: "width 0.1s linear",
            opacity: scrolled ? 1 : 0,
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center group"
            aria-label="Alan Joy Wilson — home"
          >
            <div
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-ink-200 transition-all duration-300 shadow-sm flex-shrink-0"
              style={{
                borderColor: scrolled ? undefined : "rgba(255,255,255,0.3)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <Image
                src={getAssetPath("/images/logo.jpg")}
                alt="Alan Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12 ml-auto" aria-label="Primary navigation">
            {navLinks.map((link, i) => (
              <Link
                key={link.name}
                href={link.href}
                className="nav-link"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(-6px)",
                  transition: `opacity 0.4s ease ${100 + i * 60}ms, transform 0.4s cubic-bezier(0.16,1,0.3,1) ${100 + i * 60}ms, color 0.15s ease`,
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2 group"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-px w-5 bg-ink-900 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[5px]" : ""
                }`}
            />
            <span
              className={`block h-px bg-ink-900 transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4"
                }`}
            />
            <span
              className={`block h-px w-5 bg-ink-900 transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
                }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        data-lenis-prevent
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 ease-spring md:hidden ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="flex-1 flex flex-col justify-center px-8 gap-8 sm:gap-10">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-3xl sm:text-4xl font-bold text-ink-900 hover:text-ink-600 transition-colors duration-150"
              style={{
                transform: menuOpen ? "translateX(0)" : "translateX(-12px)",
                transition: menuOpen
                  ? `transform 0.3s ${i * 60}ms cubic-bezier(0.16, 1, 0.3, 1), color 0.15s ease`
                  : "transform 0.3s 0ms cubic-bezier(0.16, 1, 0.3, 1), color 0.15s ease",
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="px-8 pb-10 sm:pb-12">
          <a
            href="mailto:alanjoywilson@gmail.com"
            className="text-sm font-medium text-ink-400"
          >
            alanjoywilson@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
