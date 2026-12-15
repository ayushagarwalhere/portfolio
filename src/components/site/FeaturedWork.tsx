"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featured, slug } from "@/src/data/content";

const host = (u: string) => new URL(u).host;
const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

// Scrambles el's text into its final value; final text is already in the DOM for no-JS / screen readers.
function scramble(el: HTMLElement) {
  const final = el.dataset.text ?? "";
  let frame = 0;
  const total = 28;
  const tick = () => {
    const done = Math.floor((frame / total) * final.length);
    el.textContent =
      final.slice(0, done) +
      final
        .slice(done)
        .replace(/\S/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]);
    if (frame++ < total) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  tick();
}

export default function FeaturedWork() {
  const root = useRef<HTMLElement>(null);

  // clips play only while on screen, and never under reduced motion (poster stays)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vids = root.current!.querySelectorAll("video");
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".fw-panel", root.current);
      panels.forEach((panel, i) => {
        // log line types in once when the panel arrives
        ScrollTrigger.create({
          trigger: panel,
          start: "top 60%",
          once: true,
          onEnter: () => panel.querySelectorAll<HTMLElement>("[data-text]").forEach(scramble),
        });
        // the panel being covered sinks back as the next one slides over it
        const next = panels[i + 1];
        if (!next) return;
        gsap.to(panel.querySelector(".fw-inner"), {
          scale: 0.92,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 4rem", scrub: true },
        });
      });
      // image parallax inside its frame
      gsap.utils.toArray<HTMLElement>(".fw-shot", root.current).forEach((img) =>
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } },
        ),
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative">
      <div data-reveal className="flex items-end justify-between gap-6 px-[var(--pad)] pb-10 pt-28 md:pt-40">
        <h2 id="work-title" className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.85] tracking-[-0.03em]">
          <span className="reveal-line">
            <span>Selected</span>
          </span>
          <span className="reveal-line italic text-orange">
            <span style={{ "--d": "0.1s" } as React.CSSProperties}>work</span>
          </span>
        </h2>
        <p className="label fade hidden max-w-[15rem] text-right leading-relaxed sm:block">
          Shipped in 2026, all live.
          <br />
          Open them; they work.
        </p>
      </div>

      {featured.map((p, i) => (
        <article
          key={p.title}
          id={slug(p.title)}
          aria-labelledby={`${slug(p.title)}-t`}
          className="fw-panel relative border-t border-line bg-bg md:sticky md:top-16 md:h-[calc(100svh-4rem)] md:overflow-hidden"
        >
          <div className="fw-inner grid h-full origin-top gap-8 px-[var(--pad)] py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 md:py-12">
            <div className="flex min-w-0 flex-col">
              <div className="flex items-center justify-between">
                <span className="label">
                  <span className="text-orange">0{i + 1}</span> / 0{featured.length}
                </span>
                <span className="label">{p.year}</span>
              </div>

              <h3
                id={`${slug(p.title)}-t`}
                className="mt-6 font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.9] tracking-[-0.03em]"
              >
                {p.title}
              </h3>
              <p className="mt-3 font-display text-xl italic text-muted md:text-2xl">{p.kicker}</p>
              <p className="mt-6 max-w-lg leading-relaxed text-muted">{p.description}</p>

              <ul className="mt-6 grid grid-cols-2 border-t border-line font-mono text-xs uppercase tracking-[0.06em] text-ink">
                {p.proof.map((x) => (
                  <li key={x} className="border-b border-line py-2.5 pr-3">
                    <span className="mr-2 text-orange">+</span>
                    {x}
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-mono text-xs text-muted">{p.stack.join("  ·  ")}</p>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-bg transition-colors duration-300 hover:bg-orange"
                >
                  Open live site
                  <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </a>
                <a
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-300 hover:border-ink"
                >
                  Source code
                </a>
              </div>
            </div>

            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              aria-label={`Open ${p.title} live site`}
              className="group flex min-h-0 flex-col overflow-hidden rounded-lg border border-line bg-bg-2"
            >
              <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-dim" />
                  <span className="h-2 w-2 rounded-full bg-dim" />
                  <span className="h-2 w-2 rounded-full bg-dim" />
                </span>
                <span className="truncate font-mono text-[11px] text-muted">{host(p.live)}</span>
                <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-orange">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-orange" />
                  Live
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:flex-1">
                {/* looping muted clip of the live site, plays like a GIF; poster shows until it loads */}
                <video
                  src={p.video}
                  poster={p.image}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`${p.title} site, scrolling preview`}
                  className="fw-shot absolute inset-0 h-full w-full scale-[1.14] object-cover object-top"
                />
              </div>
              <div className="border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted" aria-hidden>
                <span className="text-dim">$</span>{" "}
                <span data-text={`deploy --prod  ->  ${host(p.live)}  ready`}>
                  {`deploy --prod  ->  ${host(p.live)}  ready`}
                </span>
                <span className="caret ml-1 text-orange">▍</span>
              </div>
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
