"use client";

import { useEffect, useRef, ReactNode } from "react";

type Variant = "fade-up" | "fade-left" | "fade-right" | "scale-in" | "slide-in";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;      // ms
  duration?: number;   // ms
  variant?: Variant;
  threshold?: number;
  once?: boolean;
}

const INITIAL_STYLES: Record<Variant, string> = {
  "fade-up":    "opacity:0;transform:translateY(32px)",
  "fade-left":  "opacity:0;transform:translateX(-28px)",
  "fade-right": "opacity:0;transform:translateX(28px)",
  "scale-in":   "opacity:0;transform:scale(0.92)",
  "slide-in":   "opacity:0;transform:translateY(16px) scaleY(0.96)",
};

const VISIBLE_STYLES: Record<Variant, string> = {
  "fade-up":    "opacity:1;transform:translateY(0)",
  "fade-left":  "opacity:1;transform:translateX(0)",
  "fade-right": "opacity:1;transform:translateX(0)",
  "scale-in":   "opacity:1;transform:scale(1)",
  "slide-in":   "opacity:1;transform:translateY(0) scaleY(1)",
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 600,
  variant = "fade-up",
  threshold = 0.12,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Apply initial style
    const initial = INITIAL_STYLES[variant].split(";");
    initial.forEach((s) => {
      const [prop, val] = s.split(":");
      (el.style as any)[prop] = val;
    });
    el.style.transition = `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    el.style.willChange = "opacity, transform";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const visible = VISIBLE_STYLES[variant].split(";");
          visible.forEach((s) => {
            const [prop, val] = s.split(":");
            (el.style as any)[prop] = val;
          });
          if (once) {
            observer.unobserve(el);
            // Free GPU layer after animation completes to maximize scroll performance
            setTimeout(() => {
              if (el) el.style.willChange = "auto";
            }, duration + delay + 100);
          }
        } else if (!once) {
          const initial2 = INITIAL_STYLES[variant].split(";");
          initial2.forEach((s) => {
            const [prop, val] = s.split(":");
            (el.style as any)[prop] = val;
          });
        }
      },
      { threshold, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, variant, threshold, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
