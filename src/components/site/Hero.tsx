import MagneticGrid from "@/src/components/background";
import Clock from "./Clock";
import { featured, skills, slug } from "@/src/data/content";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero() {
  const ticker = skills.flatMap((c) => c.items.map(([n]) => n));

  return (
    <section id="top" data-hero aria-label="Intro" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="absolute inset-0 hidden md:block">
        <MagneticGrid />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(#2a2824_1px,transparent_1px)] [background-size:22px_22px] md:hidden"
      />

      <div data-reveal className="pointer-events-none relative flex flex-1 flex-col justify-between px-[var(--pad)] pb-8 pt-10">
        <div className="fade flex flex-wrap items-start justify-between gap-4" style={d(0.5)}>
          <p className="label max-w-[16rem] leading-relaxed">
            Full-stack developer
            <br />
            B.Tech Mechanical · NIT Hamirpur
          </p>
          <div className="flex flex-col gap-1.5 sm:items-end">
            <p className="label flex items-center gap-2 text-ink">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-orange" />
              Open to opportunities
            </p>
            <Clock />
          </div>
        </div>

        <h1 className="relative isolate mt-10 font-display leading-[0.82] tracking-[-0.035em] text-ink">
          <span className="sr-only">Ayush Agarwal</span>
          <span aria-hidden data-hero-a className="reveal-line text-[clamp(4.6rem,19vw,19rem)]">
            <span style={d(0.05)}>Ayush</span>
          </span>
          <span aria-hidden data-hero-b className="reveal-line text-right text-[clamp(4.6rem,19vw,19rem)] italic text-orange">
            <span style={d(0.18)}>Agarwal</span>
          </span>
          {/* portrait fills the gap right of "Ayush"; only its cut-off bottom hides behind "Agarwal" */}
          <img
            data-hero-portrait
            src="/images/img1.png"
            alt=""
            width={186}
            height={342}
            className="fade absolute bottom-[22%] left-[74%] -z-10 h-[88%] w-auto -translate-x-1/2 grayscale contrast-110 brightness-105 [mask-image:linear-gradient(to_bottom,#000_80%,transparent_100%)] max-sm:left-[78%] max-sm:h-[130%] max-sm:bottom-[26%]"
            style={d(0.45)}
          />
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p className="fade max-w-xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-muted" style={d(0.6)}>
            I build software people actually use: a fest platform that held{" "}
            <span className="text-ink">2K+ users</span>, a hunt that ran{" "}
            <span className="text-ink">500+ players live</span>, and this month{" "}
            <span className="text-ink">three new tools</span> on the web.
          </p>
          <div className="fade pointer-events-auto flex flex-col gap-2 md:items-end" style={d(0.75)}>
            <span className="label">Latest ships</span>
            <div className="flex flex-wrap gap-x-5 gap-y-1 md:justify-end">
              {featured.map((p) => (
                <a key={p.title} href={`#${slug(p.title)}`} className="u-link font-display text-2xl italic text-ink hover:text-orange">
                  {p.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-line bg-bg py-3" aria-hidden>
        <div data-marquee className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="text-orange">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

