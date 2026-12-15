"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Dot + ring with difference blend; ring grows over links and shows a label over [data-cursor].
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.body.classList.add("has-cursor");
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });

    const move = (e: MouseEvent) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      const hot = t.closest("a, button");
      const text = tagged?.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, {
        scale: text ? 3.2 : hot ? 1.8 : 1,
        duration: 0.35,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-white mix-blend-difference max-md:hidden"
      >
        <span ref={label} className="font-mono text-[3.5px] uppercase tracking-wider text-white" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference max-md:hidden"
      />
    </>
  );
}
