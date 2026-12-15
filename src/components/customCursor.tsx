"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Mode = "idle" | "link" | "label" | "text";

const SHAPES: Record<Mode, gsap.TweenVars> = {
  idle: { width: 30, height: 30, borderRadius: 999, backgroundColor: "rgba(237,233,224,0)", borderColor: "rgba(237,233,224,1)" },
  link: { width: 58, height: 58, borderRadius: 999, backgroundColor: "rgba(237,233,224,1)", borderColor: "rgba(237,233,224,0)" },
  label: { width: 96, height: 96, borderRadius: 999, backgroundColor: "rgba(255,95,21,1)", borderColor: "rgba(255,95,21,0)" },
  text: { width: 3, height: 30, borderRadius: 1, backgroundColor: "rgba(255,95,21,1)", borderColor: "rgba(255,95,21,0)" },
};

// Liquid ring that stretches with speed, fills over links, shows a label over [data-cursor]
// and turns into a blinking caret over text. Desktop + motion-OK only.
export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const stretch = useRef<HTMLDivElement>(null);
  const shape = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.body.classList.add("has-cursor");

    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    const pos = { ...mouse };
    let mode: Mode = "idle";
    let shown = false;

    gsap.set([wrap.current, dot.current], { x: pos.x, y: pos.y, opacity: 0 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.06 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.06 });

    const setMode = (next: Mode, text = "") => {
      if (label.current) label.current.textContent = text;
      if (next === mode) return;
      mode = next;
      gsap.to(shape.current, { ...SHAPES[next], duration: 0.45, ease: "expo.out", overwrite: "auto" });
      gsap.to(label.current, { opacity: next === "label" ? 1 : 0, scale: next === "label" ? 1 : 0.6, duration: 0.3 });
      // difference blend reads on any background, but would turn orange blue
      wrap.current!.style.mixBlendMode = next === "label" || next === "text" ? "normal" : "difference";
      shape.current!.classList.toggle("caret", next === "text");
      gsap.to(dot.current, { opacity: next === "idle" ? 1 : 0, duration: 0.2 });
    };

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dx(e.clientX);
      dy(e.clientY);
      if (!shown) {
        shown = true;
        pos.x = mouse.x;
        pos.y = mouse.y;
        gsap.to([wrap.current, dot.current], { opacity: 1, duration: 0.3 });
      }
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      if (tagged) return setMode("label", `${tagged.dataset.cursor} ↗`);
      if (t.closest("a, button, [role=tab]")) return setMode("link");
      if (t.closest("p, h1, h2, h3, li, dd") && !t.closest("[aria-hidden=true]")) return setMode("text");
      setMode("idle");
    };

    const down = () => gsap.to(stretch.current, { scale: 0.75, duration: 0.15, ease: "power2.out" });
    const up = () => gsap.to(stretch.current, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const leave = () => {
      shown = false;
      gsap.to([wrap.current, dot.current], { opacity: 0, duration: 0.3 });
    };

    // one ticker: ease the ring toward the mouse and stretch it along its velocity
    const tick = () => {
      const k = 1 - Math.pow(0.8, gsap.ticker.deltaRatio()); // same follow speed at any frame rate
      const vx = (mouse.x - pos.x) * k;
      const vy = (mouse.y - pos.y) * k;
      pos.x += vx;
      pos.y += vy;
      gsap.set(wrap.current, { x: pos.x, y: pos.y });
      const speed = Math.min(Math.hypot(vx, vy), 60);
      const s = mode === "text" ? 0 : speed / 60;
      gsap.set(stretch.current, {
        rotation: (Math.atan2(vy, vx) * 180) / Math.PI,
        scaleX: 1 + s * 0.55,
        scaleY: 1 - s * 0.3,
      });
    };
    gsap.ticker.add(tick);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      gsap.ticker.remove(tick);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div
        ref={wrap}
        aria-hidden
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference max-md:hidden"
      >
        <div ref={stretch} className="absolute left-0 top-0">
          <div
            ref={shape}
            className="absolute left-0 top-0 h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: "rgba(237,233,224,1)" }}
          />
        </div>
        <span
          ref={label}
          className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-[#0a0a09] opacity-0"
        />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-orange max-md:hidden"
      />
    </>
  );
}
