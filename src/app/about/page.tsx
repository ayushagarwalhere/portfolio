"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const socialLinks = [
  {
    platform: "GitHub",
    handle: "ayushagarwalhere",
    href: "https://github.com/ayushagarwalhere",
  },
  {
    platform: "LinkedIn",
    handle: "Ayush Agarwal",
    href: "https://www.linkedin.com/in/ayush-agarwal-b8196232a",
  },
  {
    platform: "Instagram",
    handle: "ayushagarwalhere",
    href: "https://www.instagram.com/ayushagarwalhere/?hl=en",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Staggered reveal on mount
  useEffect(() => {
    const els = pageRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els) return;
    els.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.75s ease, transform 0.75s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100 + i * 130);
    });
  }, []);

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Mono:wght@300;400&display=swap');

        .font-cormorant { font-family: 'Cormorant Garamond', serif; }
        .font-dmmono    { font-family: 'DM Mono', monospace; }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.35; transform: scale(0.75); }
        }
        @keyframes breathe {
          0%, 100% { width: 24px; }
          50%       { width: 40px; }
        }
        @keyframes noise-shift {
          0%   { transform: translate(0, 0); }
          25%  { transform: translate(-1%, -1%); }
          50%  { transform: translate(1%, 0); }
          75%  { transform: translate(0, 1%); }
          100% { transform: translate(0, 0); }
        }

        .animate-pulse-dot  { animation: pulse-dot 2.5s ease infinite; }
        .animate-breathe    { animation: breathe 2.2s ease infinite; }
        .noise-layer        { animation: noise-shift 8s ease infinite; }

        .connect-card:hover .arrow-icon { transform: translate(3px, -3px); }
        .arrow-icon { transition: transform 0.25s ease; display: inline-block; }

        .divider-expand {
          animation: divider-in 0.9s cubic-bezier(0.16,1,0.3,1) 0.7s both;
          transform-origin: left;
        }
        @keyframes divider-in {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }
      `}</style>

      <div className="relative min-h-screen bg-[#080808] overflow-x-hidden font-dmmono">

        {/* Noise texture overlay */}
        <div
          className="noise-layer pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Page content */}
        <div ref={pageRef} className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 py-16 pb-24">

          {/* ── Top bar ── */}
          <header data-reveal className="flex justify-between items-center mb-24">
            <span className="font-cormorant text-[#e8e4dc] text-lg tracking-[0.15em]">AA</span>
            <span className="font-dmmono text-[0.6rem] tracking-[0.25em] text-[#444] uppercase">About</span>
          </header>

          {/* ── Hero ── */}
          <section className="mb-20">
            <p
              data-reveal
              className="font-dmmono text-[0.6rem] tracking-[0.3em] text-[#444] uppercase mb-6"
            >
              Portfolio — Developer
            </p>

            {/* Name */}
            <div data-reveal className="overflow-hidden mb-1">
              <h1 className="font-cormorant font-light text-[clamp(3.5rem,9vw,6rem)] leading-[1.0] text-[#f0ece3] tracking-[-0.01em]">
                Ayush{" "}
                <em className="font-cormorant italic font-light text-[#777]">Agarwal</em>
              </h1>
            </div>

            {/* Sub-title */}
            <p data-reveal className="font-cormorant italic font-light text-[clamp(1.1rem,3vw,1.7rem)] text-[#555] mt-2 mb-10">
              building things for the web
            </p>

            {/* Divider */}
            <div className="divider-expand h-px w-10 bg-[#222] mb-10" />

            {/* Bio */}
            <div data-reveal>
              <p className="font-cormorant font-light text-[1.2rem] sm:text-[1.3rem] leading-[1.85] text-[#888] max-w-xl">
                <span className="font-cormorant italic text-[4.5rem] leading-[0.8] text-[#181818] float-left mr-2 mt-2">
                  "
                </span>
                A developer who believes{" "}
                <strong className="font-normal text-[#ccc8c0]">code is craft</strong>. I build
                clean, purposeful digital experiences from the logic beneath to the pixels on
                top. Drawn to the intersection of{" "}
                <strong className="font-normal text-[#ccc8c0]">elegance and function</strong>,
                where the best interfaces feel inevitable.
              </p>

              {/* Status */}
              <div className="flex items-center gap-2 mt-6">
                <span className="animate-pulse-dot inline-block w-[6px] h-[6px] rounded-full bg-[#3d7a5a]" />
                <span className="font-dmmono text-[0.6rem] tracking-[0.22em] text-[#3d5a4a] uppercase">
                  Open to opportunities
                </span>
              </div>
            </div>
          </section>

          {/* ── Social Links ── */}
          <section className="mb-16">
            <p data-reveal className="font-dmmono text-[0.58rem] tracking-[0.35em] text-[#2e2e2e] uppercase mb-6">
              — Find me
            </p>

            <div
              data-reveal
              className="grid grid-cols-1 sm:grid-cols-3 border border-[#151515] divide-y sm:divide-y-0 sm:divide-x divide-[#151515]"
            >
              {socialLinks.map(({ platform, handle, href }) => (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="connect-card group flex flex-col gap-3 px-5 py-6 bg-[#0b0b0b] hover:bg-[#101010] transition-colors duration-300"
                >
                  <span className="font-dmmono text-[0.55rem] tracking-[0.28em] text-[#3a3a3a] uppercase">
                    {platform}
                  </span>
                  <span className="font-cormorant italic font-light text-[1.05rem] text-[#b8b4ac]">
                    {handle}
                  </span>
                  <span className="arrow-icon font-dmmono text-xs text-[#2e2e2e] mt-auto">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* ── Footer ── */}
          <footer
            data-reveal
            className="flex justify-between items-center pt-6 border-t border-[#131313]"
          >
            <span className="font-dmmono text-[0.58rem] tracking-[0.15em] text-[#242424]">
              © 2026 Ayush Agarwal
            </span>
            <Link href="/home" className="ach-back-link">← Home</Link>
          </footer>

        </div>
      </div>
    </>
  );
}