"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { archive } from "@/src/data/content";

// Index list; on fine pointers a preview of the hovered row trails the cursor.
export default function Archive() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = preview.current;
    gsap.set(el, { x: innerWidth * 0.72, y: innerHeight * 0.5 }); // sensible spot for keyboard focus
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const r = gsap.quickTo(el, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    const move = (e: MouseEvent) => {
      x(e.clientX);
      y(e.clientY);
      r(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section aria-labelledby="archive-title" className="relative border-t border-line px-[var(--pad)] py-24 md:py-36">
      <div data-reveal className="mb-12 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <h2 id="archive-title" className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">
          <span className="reveal-line">
            <span>Earlier builds</span>
          </span>
        </h2>
        <p className="label fade">Campus platforms, events, tools · 2023–2025</p>
      </div>

      <ul onMouseLeave={() => setActive(null)} className="border-t border-line">
        {archive.map((p, i) => (
          <li key={p.title} className="border-b border-line">
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-6 transition-[opacity,padding] duration-500 md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1fr)_3rem] lg:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1fr)_15rem] md:py-8 md:hover:pl-4 ${
                active !== null && active !== i ? "md:opacity-30" : ""
              }`}
            >
              <span className="font-mono text-xs text-dim">0{i + 1}</span>
              <span className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] leading-none tracking-[-0.02em] transition-colors duration-300 group-hover:text-orange">
                {p.title}
              </span>
              <span className="col-start-2 max-w-md text-sm leading-relaxed text-muted md:col-start-3 md:row-start-1">
                {p.description}
              </span>
              <span className="label col-start-3 row-start-1 text-right md:col-start-4">
                <span className="hidden lg:inline">{p.tag} </span>↗
              </span>
              <span className="relative col-span-2 col-start-2 mt-2 block aspect-[16/9] overflow-hidden rounded md:hidden">
                <Image src={p.image} alt="" fill sizes="90vw" className="object-cover object-top" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[15rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 md:block"
      >
        {archive.map((p, i) => (
          <div
            key={p.title}
            className="absolute inset-0 overflow-hidden rounded-md transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
            style={{
              clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)",
              opacity: active === i ? 1 : 0,
            }}
          >
            <Image src={p.image} alt="" fill sizes="384px" className="object-cover object-top" />
          </div>
        ))}
      </div>
    </section>
  );
}
