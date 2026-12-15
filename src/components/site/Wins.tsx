import { achievements } from "@/src/data/content";

export default function Wins() {
  return (
    <section id="wins" aria-labelledby="wins-title" className="border-t border-line px-[var(--pad)] py-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div data-reveal className="md:sticky md:top-28 md:self-start">
          <h2 id="wins-title" className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">
            <span className="reveal-line">
              <span>Wins &amp;</span>
            </span>
            <span className="reveal-line italic text-orange">
              <span style={{ "--d": "0.1s" } as React.CSSProperties}>milestones</span>
            </span>
          </h2>
          <dl className="fade mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              [String(achievements.length).padStart(2, "0"), "Highlights"],
              ["8.56", "CGPA"],
              ["∞", "Still building"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="label">{l}</dt>
                <dd className="mt-1 font-display text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="border-t border-line">
          {achievements.map((a) => {
            const body = (
              <>
                <span className="label pt-1">{a.year || "—"}</span>
                <span>
                  <span className="label block text-dim">{a.tag}</span>
                  <span className="mt-2 block font-display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-tight tracking-[-0.01em] transition-colors duration-300 group-hover:text-orange">
                    {a.title}
                    {a.link && <span className="ml-2 text-base text-muted">↗</span>}
                  </span>
                  <span className="mt-2 block max-w-xl text-sm leading-relaxed text-muted">{a.desc}</span>
                </span>
                <span className="hidden rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream sm:block">
                  {a.badge}
                </span>
              </>
            );
            const cls = "group grid grid-cols-[3.5rem_1fr] items-start gap-4 py-8 sm:grid-cols-[4.5rem_1fr_auto]";
            return (
              <li key={a.title} data-reveal className="fade border-b border-line">
                {a.link ? (
                  <a href={a.link} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
