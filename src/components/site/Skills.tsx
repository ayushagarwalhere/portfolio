"use client";

import { useState } from "react";
import { skills } from "@/src/data/content";

// these logos are black and vanish on the dark background
const DARK_LOGOS = new Set(["Express", "Next.js", "Vercel", "GitHub", "Prisma", "Solidity"]);

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = skills[active];

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line bg-bg-2 px-[var(--pad)] py-24 md:py-36">
      <div data-reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <h2 id="skills-title" className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">
          <span className="reveal-line">
            <span>The toolkit</span>
          </span>
        </h2>
        <p className="fade max-w-md text-muted md:justify-self-end md:text-right">
          From system design to pixel detail. Picked for the job, not for the résumé.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-[16rem_1fr]">
        <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-0 md:overflow-visible md:pb-0">
          {skills.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={active === i}
              aria-controls="skills-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!step) return;
                e.preventDefault();
                const n = (i + step + skills.length) % skills.length;
                setActive(n);
                document.getElementById(`tab-${skills[n].id}`)?.focus();
              }}
              className={`flex shrink-0 items-center justify-between gap-6 whitespace-nowrap rounded-full border px-4 py-2 text-left font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 md:rounded-none md:border-0 md:border-b md:border-line md:px-0 md:py-4 ${
                active === i ? "border-orange text-ink" : "border-line text-muted hover:text-ink"
              }`}
            >
              {c.label}
              <span className={`hidden font-display text-lg normal-case italic md:inline ${active === i ? "text-orange" : "text-dim"}`}>
                {c.items.length}
              </span>
            </button>
          ))}
        </div>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          key={current.id}
          className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-4"
        >
          {current.items.map(([name, icon], i) => (
            <div
              key={name}
              className="group flex aspect-[4/3] animate-[fadein_.6s_cubic-bezier(.16,1,.3,1)_both] flex-col justify-between border-b border-r border-line p-5 transition-colors duration-300 hover:bg-bg"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <img
                src={icon}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                className={`h-10 w-10 ${DARK_LOGOS.has(name) ? "invert" : ""} transition-[filter] duration-500 md:grayscale md:brightness-75 md:group-hover:grayscale-0 md:group-hover:brightness-100`}
              />
              <span className="font-display text-xl tracking-tight md:text-2xl">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
