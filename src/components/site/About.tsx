import { RESUME_LINK, socials } from "@/src/data/content";
import BigWord from "./BigWord";

export default function About() {
  return (
    <footer id="about" aria-labelledby="about-title" className="relative overflow-hidden border-t border-line pt-24 md:pt-36">
      <div className="grid gap-14 px-[var(--pad)] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div data-reveal>
          <p className="label mb-6">About</p>
          <h2 id="about-title" className="font-display text-[clamp(2rem,4.4vw,4.2rem)] leading-[1.08] tracking-[-0.02em]">
            <span className="reveal-line">
              <span>A developer who believes</span>
            </span>
            <span className="reveal-line">
              <span style={{ "--d": "0.08s" } as React.CSSProperties}>
                <em className="text-orange">code is craft</em>. Logic
              </span>
            </span>
            <span className="reveal-line">
              <span style={{ "--d": "0.16s" } as React.CSSProperties}>beneath, pixels on top.</span>
            </span>
          </h2>
          <p className="fade mt-8 max-w-xl leading-relaxed text-muted" style={{ "--d": "0.3s" } as React.CSSProperties}>
            Mechanical Engineering student at NIT Hamirpur with no formal CS background. I learned
            software engineering by building and shipping real systems and learning from what
            broke, and I&apos;m going deeper on system design, distributed systems and backend
            architecture. Open-source contributor and coordinator at ISTE-NITH.
          </p>
          <p className="fade mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-orange" />
            Open to opportunities · remote friendly
          </p>
        </div>

        <div data-reveal className="flex flex-col justify-end">
          <p className="label mb-4">Find me</p>
          <ul className="border-t border-line">
            {[...socials, { platform: "Resume", handle: "View PDF", href: RESUME_LINK }].map((s) => (
              <li key={s.platform} className="fade border-b border-line">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-5"
                >
                  <span className="label">{s.platform}</span>
                  <span className="font-display text-2xl italic text-ink transition-colors duration-300 group-hover:text-orange">
                    {s.handle}
                    <span className="ml-2 inline-block text-base transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <BigWord text="LET'S BUILD" />

      <div className="flex flex-wrap justify-between gap-2 border-t border-line px-[var(--pad)] py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        <span>© {new Date().getFullYear()} Ayush Agarwal</span>
        <a href="#top" className="u-link hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
