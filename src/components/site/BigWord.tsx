"use client";

import { useState } from "react";

// Giant word whose letters alternate orange / cream and swap + lift on hover.
export default function BigWord({ text }: { text: string }) {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <p
      data-bigword
      aria-label={text}
      className="mt-24 flex select-none justify-center overflow-hidden whitespace-nowrap px-2 font-display text-[clamp(3.2rem,14.5vw,16rem)] font-black leading-[0.8] tracking-[-0.04em] md:mt-36"
    >
      {text.split("").map((ch, i) => {
        const odd = i % 2 === 1;
        const on = hover === i;
        return (
          // outer span is moved by the scroll animation, inner one by hover, so they never fight
          <span key={i} aria-hidden data-letter className="inline-block">
            <span
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="inline-block transition-[transform,color] duration-300 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{
                color: odd !== on ? "var(--cream)" : "var(--orange)",
                transform: on ? "translateY(-10px) rotate(-3deg)" : "none",
              }}
            >
              {ch === " " ? " " : ch}
            </span>
          </span>
        );
      })}
    </p>
  );
}
