"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const achievements = [
  {
    id: "01",
    tag: "Cybersecurity",
    title: "First Place — Capture The Flag",
    desc: "Secured first place in a competitive Capture The Flag event by solving cryptography, web exploitation, and reverse-engineering challenges under strict time constraints.",
    year: "2024",
    badge: "Gold",
    badgeType: "gold",
  },
  {
    id: "02",
    tag: "Education",
    title: "LeetCode-50 badge",
    desc: "Depicting consistency in solving DSA problems, solved around 120 problems across all difficulties.",
    year: "2024",
    badge: "Verified",
    badgeType: "default",
  },
  {
    id: "03",
    tag: "Academic",
    title: "Top 5% in Class — NIT Hamirpur",
    desc: "Ranked among the top 5% of the Computer Science batch at NIT Hamirpur with a CGPA of 8.8, reflecting strong and consistent academic performance across core technical coursework.",
    year: "2023",
    badge: "Honour",
    badgeType: "silver",
  },
  {
    id: "04",
    tag: "Certification",
    title: "Angela Yu Full Stack Web Dev Certified",
    desc: "Started my development journey with this course and it helped me strengthening my basic principles of development.",
    year: "2023",
    badge: "Certified",
    badgeType: "default",
  },
  {
    id: "05",
    tag: "Project",
    title: "Shipped — Production Website",
    desc: "Deployed the technical fest registration website, PRODYOGIKI'26, on college servers using Docker for reliable releases and stable event-time operations.",
    year: "2023",
    badge: "Live",
    badgeType: "live",
    link: "https://prody.nith.ac.in",
  },
];

const stats = [
  { num: "05", label: "Total achievements" },
  { num: "10+", label: "Months active" },
  { num: "∞", label: "Still building" },
];

export default function AchievementsPage() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            const idx = Number(el.dataset.index);
            const bar = barRefs.current[idx];
            if (bar) {
              setTimeout(() => {
                bar.style.width = "60%";
              }, 300);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Mono:wght@300;400&display=swap');

        .ach-body {
          background: #080808;
          color: #e8e4dc;
          font-family: 'DM Mono', monospace;
          min-height: 100vh;
          overflow-x: hidden;
        }

        .ach-noise {
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.5;
        }

        .ach-page {
          position: relative;
          z-index: 1;
          max-width: 820px;
          margin: 0 auto;
          padding: 4rem 2rem 7rem;
        }

        @keyframes ach-fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes ach-slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes ach-expand {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }

        @keyframes ach-fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .ach-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5rem;
          opacity: 0;
          animation: ach-fadeUp 0.8s ease 0.1s forwards;
        }

        .ach-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          letter-spacing: 0.15em;
          color: #e8e4dc;
          text-decoration: none;
        }

        .ach-nav-tag {
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: #444;
          text-transform: uppercase;
        }

        .ach-eyebrow {
          font-size: 0.62rem;
          letter-spacing: 0.3em;
          color: #333;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
          opacity: 0;
          animation: ach-fadeUp 0.8s ease 0.2s forwards;
        }

        .ach-header-inner {
          position: relative;
          overflow: visible;
        }

        .ach-big-star {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(5rem, 14vw, 10rem);
          font-weight: 300;
          line-height: 1;
          color: #111;
          -webkit-text-stroke: 1px #fff;
          position: absolute;
          right: -0.5rem;
          top: -1rem;
          pointer-events: none;
          user-select: none;
          opacity: 0;
          animation: ach-fadeIn 1s ease 0.3s forwards;
        }

        .ach-page-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.8rem, 7vw, 5rem);
          font-weight: 300;
          line-height: 1.05;
          color: #f0ece3;
          letter-spacing: -0.01em;
          opacity: 0;
          animation: ach-slideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
        }

        .ach-page-title em {
          font-style: italic;
          color: #555;
        }

        .ach-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-style: italic;
          color: #3a3a3a;
          margin-top: 0.8rem;
          opacity: 0;
          animation: ach-fadeUp 0.8s ease 0.5s forwards;
        }

        .ach-hrule {
          width: 100%;
          height: 1px;
          background: #111;
          margin: 3rem 0;
          opacity: 0;
          transform-origin: left;
          animation: ach-expand 0.9s ease 0.55s forwards;
        }

        .ach-list {
          display: flex;
          flex-direction: column;
        }

        .ach-item {
          display: grid;
          grid-template-columns: 3rem 1fr auto;
          align-items: start;
          gap: 1.5rem;
          padding: 2rem 0;
          border-bottom: 1px solid #0f0f0f;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease, transform 0.7s ease;
          cursor: default;
        }

        .ach-item:hover .ach-item-title { color: #d0ccc4; }
        .ach-item:hover .ach-item-num   { color: #2a2a2a; }
        .ach-item:hover .ach-bar        { width: 100% !important; }

        .ach-item-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          font-weight: 300;
          color: #181818;
          line-height: 1;
          transition: color 0.3s ease;
          padding-top: 0.1rem;
        }

        .ach-item-body {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .ach-item-tag {
          font-size: 0.58rem;
          letter-spacing: 0.25em;
          color: #2f2f2f;
          text-transform: uppercase;
        }

        .ach-item-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.45rem;
          font-weight: 300;
          color: #999;
          line-height: 1.3;
          transition: color 0.3s ease;
        }

        .ach-item-desc {
          font-size: 0.68rem;
          letter-spacing: 0.05em;
          color: #2d2d2d;
          line-height: 1.7;
          margin-top: 0.2rem;
          max-width: 480px;
        }

        .ach-bar-wrap {
          height: 1px;
          background: #111;
          margin-top: 0.8rem;
          overflow: hidden;
        }

        .ach-bar {
          height: 100%;
          background: #222;
          width: 0;
          transition: width 0.6s ease;
        }

        .ach-item-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.4rem;
          padding-top: 0.3rem;
        }

        .ach-meta-year {
          font-size: 0.62rem;
          letter-spacing: 0.15em;
          color: #252525;
        }

        .ach-badge {
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 0.25rem 0.6rem;
          border: 1px solid #161616;
          color: #00000;
          display: inline-block;
        }

        .ach-badge-gold   { border-color: #2a2418; color: #4a3d20; }
        .ach-badge-silver { border-color: #1a1a1e; color: #2e2e38; }

        .ach-badge-link {
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease, color 0.25s ease;
        }

        @keyframes ach-livePulse {
          0%   { box-shadow: 0 0 0 0 rgba(122, 209, 122, 0.35); }
          100% { box-shadow: 0 0 0 9px rgba(122, 209, 122, 0); }
        }

        .ach-badge-live {
          border-color: #3f5f3f;
          color: #7ad17a;
        }

        .ach-badge-link.ach-badge-live:hover {
          transform: translateY(-1px);
          animation: ach-livePulse 1s ease infinite;
        }

        .ach-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid #111;
          margin-top: 4rem;
          opacity: 0;
          animation: ach-fadeUp 0.8s ease 1.4s forwards;
        }

        .ach-stat-cell {
          padding: 1.5rem 1.2rem;
          border-right: 1px solid #111;
        }

        .ach-stat-cell:last-child { border-right: none; }

        .ach-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.5rem;
          font-weight: 300;
          color: #1e1e1e;
          line-height: 1;
          margin-bottom: 0.4rem;
        }

        .ach-stat-label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: #2a2a2a;
          text-transform: uppercase;
        }

        .ach-footer {
          margin-top: 5rem;
          padding-top: 2rem;
          border-top: 1px solid #111;
          display: flex;
          justify-content: space-between;
          align-items: center;
          opacity: 0;
          animation: ach-fadeUp 0.8s ease 1.6s forwards;
        }

        .ach-footer-copy {
          font-size: 0.6rem;
          color: #ffffff;
          letter-spacing: 0.15em;
        }

        .ach-back-link {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: #ffffff;
          text-transform: uppercase;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: color 0.2s ease;
        }

        .ach-back-link:hover { color: #555; }

        @media (max-width: 520px) {
          .ach-item { grid-template-columns: 2.2rem 1fr; gap: 1rem; }
          .ach-item-meta { display: none; }
          .ach-stats { grid-template-columns: 1fr; }
          .ach-stat-cell { border-right: none; border-bottom: 1px solid #111; }
          .ach-stat-cell:last-child { border-bottom: none; }
          .ach-page { padding: 2.5rem 1.25rem 4rem; }
        }
      `}</style>

      <div className="ach-body">
        <div className="ach-noise" />

        <div className="ach-page">
          {/* Top bar */}
          <div className="ach-top-bar">
            <Link href="/" className="ach-logo">
              AA
            </Link>
            <span className="ach-nav-tag">Achievements</span>
          </div>

          {/* Page header */}
          <div style={{ marginBottom: "5rem" }}>
            <p className="ach-eyebrow">Recognition — Honours — Milestones</p>
            <div className="ach-header-inner">
              <span className="ach-big-star">★</span>
              <h1 className="ach-page-title">
                Things I&apos;ve
                <br />
                <em>earned.</em>
              </h1>
            </div>
            <p className="ach-subtitle">A record of work that left a mark.</p>
          </div>

          <div className="ach-hrule" />

          {/* Achievements list */}
          <div className="ach-list">
            {achievements.map((a, i) => (
              <div
                key={a.id}
                className="ach-item"
                data-index={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
              >
                <span className="ach-item-num">{a.id}</span>

                <div className="ach-item-body">
                  <span className="ach-item-tag">{a.tag}</span>
                  <p className="ach-item-title">{a.title}</p>
                  <p className="ach-item-desc">{a.desc}</p>
                  <div className="ach-bar-wrap">
                    <div
                      className="ach-bar"
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                    />
                  </div>
                </div>

                <div className="ach-item-meta">
                  <span className="ach-meta-year">{a.year}</span>
                  {a.link ? (
                    <Link
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`ach-badge ach-badge-link${a.badgeType !== "default" ? ` ach-badge-${a.badgeType}` : ""}`}
                    >
                      {a.badge}
                    </Link>
                  ) : (
                    <span
                      className={`ach-badge${a.badgeType !== "default" ? ` ach-badge-${a.badgeType}` : ""}`}
                    >
                      {a.badge}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Stats strip */}
          <div className="ach-stats">
            {stats.map((s) => (
              <div key={s.label} className="ach-stat-cell">
                <p className="ach-stat-num">{s.num}</p>
                <p className="ach-stat-label">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="ach-footer">
            <span className="ach-footer-copy">© 2026 Ayush Agarwal</span>
            <Link href="/about" className="ach-back-link">
              ← About
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
