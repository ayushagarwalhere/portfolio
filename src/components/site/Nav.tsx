"use client";

import { useEffect, useState } from "react";
import { RESUME_LINK } from "@/src/data/content";

const links = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Wins", "#wins"],
  ["About", "#about"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-500 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 items-center justify-between px-[var(--pad)]"
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="h-2 w-2 bg-orange transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink">Ayush Agarwal</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([l, h], i) => (
            <li key={l}>
              <a href={h} className="u-link font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-ink">
                <span className="mr-1.5 text-dim">0{i + 1}</span>
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:border-orange hover:bg-orange hover:text-bg"
          >
            Resume ↗
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className={`block h-px w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-ink transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] border-t border-line bg-bg px-[var(--pad)] md:hidden"
      >
        <ul className="pt-6">
          {links.map(([l, h], i) => (
            <li key={l} className="border-b border-line">
              <a
                href={h}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-5 font-display text-5xl text-ink"
              >
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
