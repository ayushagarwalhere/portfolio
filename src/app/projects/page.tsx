"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DotBackground from "@/src/components/dotBackground";
import { link } from "fs";

const projects = [
  {
    id: 1,
    title: "Procurlify",
    description:
      "Procurlify enables businesses, enterprises, and organizations to manage tenders, evaluate bids, and process payments with complete transparency and security.",
    bg: "#f2c4a0",
    accent: "#e8a87c",
    tilt: "-6deg",
    cardBg: "#fdf6ee",
    link : "https://github.com/ayushagarwalhere/procurlify",
  },
  {
    id: 2,
    title: "EmailAllotmentPortal",
    description:
      "Designed and developed a secure and scalable authentication platform for the Computer Centre of NITH to streamline student onboarding and document verification.",
    bg: "#f4a261",
    accent: "#e76f51",
    tilt: "5deg",
    cardBg: "#fff9f0",
    link : "https://github.com/ayushagarwalhere/emailallotment",
  },
  {
    id: 3,
    title: "Hult Prize Campus Website",
    description:
      "Developed the official Hult Prize Campus Website for Hult Prize, featuring dynamic event pages, team registration, and responsive UI using Next and TailwindCSS, improving student engagement and participation.",
    bg: "#264653",
    accent: "#2a9d8f",
    tilt: "-4deg",
    cardBg: "#f7f3ee",
    link : "https://hult-prize-iste-nith-ouoncwfoj-ayush-agarwals-projects-7f9608ec.vercel.app/",
  },
  {
    id: 4,
    title: "Friendly Lens - Photography Portfolio",
    description:
      "Built an interactive photography portfolio using Next.js and GSAP, featuring smooth scroll animations, parallax effects, and optimized image loading for a highly engaging user experience.",
    bg: "#e9c46a",
    accent: "#f4a261",
    tilt: "7deg",
    cardBg: "#fffdf5",
    link : "https://friendly-lens.vercel.app/",
  },
  {
    id: 5,
    title: "SFD & BMD Visualiser",
    description:
      "A modern, self-contained web application for analyzing simply supported beams with point loads and uniformly distributed loads (UDLs). Built entirely with React frontend - no backend required!",
    accent: "#457b9d",
    tilt: "-3deg",
    cardBg: "#f0f8fa",
    link : "https://github.com/ayushagarwalhere/beam_analysis.fastapi",
  },
  {
    id: 6,
    title: "helper.NITH",
    description:
      "The platform is designed to help students quickly understand the college ecosystem—covering academics, cultural and technical activities, and study resources",
    bg: "#c77dff",
    accent: "#7b2d8b",
    tilt: "6deg",
    cardBg: "#fdf4ff",
    link : "https://github.com/ayushagarwalhere/helper-nith",
  },
];

// Duplicate for seamless infinite loop
const allProjects = [...projects, ...projects, ...projects];

export default function ProjectsPage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<number | null>(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredProjectChar, setHoveredProjectChar] = useState<number | null>(
    null,
  );

  const CARD_WIDTH = 320;
  const GAP = 40;
  const STEP = 1;
  const TOTAL_ORIGINAL = projects.length * (CARD_WIDTH + GAP);

  useEffect(() => {
    const animate = () => {
      if (!pausedRef.current) {
        posRef.current -= STEP;
        if (Math.abs(posRef.current) >= TOTAL_ORIGINAL) {
          posRef.current = 0;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translateX(${posRef.current}px)`;
        }
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, []);

  return (
    <div
      id="projects"
      className="relative min-h-screen overflow-hidden bg-black/40 font-playfair text-[#1a1410]"
    >
      <DotBackground />

      {/* Header */}
      <header className="projects-header relative z-10 flex items-center justify-between px-6 sm:px-12 py-6 sm:py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
            <div className="h-2.5 w-2.5 rounded-full bg-[#1a1410]" />
          </div>
          <span className="font-['Playfair_Display',serif] text-lg font-bold text-gray-200">
            Portfolio
          </span>
        </div>

        <Link href="/" className="flex items-center gap-2">
          <span className="rotate-270"></span>
          <h1 className="relative z-10 text-gray-200 mx-12 mt-2 text-sm font-bold tracking-tight">
            ⬅ &nbsp; &nbsp; Back to home
          </h1>
        </Link>
      </header>

      {/* Carousel */}
      <div
        className="projects-carousel relative z-10 overflow-visible pt-13 pb-8"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        {/* Left/Right fade edges */}
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-30 bg-linear-to-r from-[#1d1916] to-transparent" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-30 bg-linear-to-l from-[#1d1916] to-transparent" />

        <div
          ref={trackRef}
          className="projects-track flex will-change-transform"
          style={{ gap: `${GAP}px`, paddingLeft: 80 }}
        >
          {allProjects.map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              className="project-card relative w-85 shrink-0 cursor-pointer origin-bottom transition-all duration-300 ease-in-out"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                transform:
                  hoveredCard === idx
                    ? `rotate(0deg) scale(1.07) translateY(-12px)`
                    : `rotate(${project.tilt})`,
                boxShadow:
                  hoveredCard === idx ? "0 40px 80px rgba(0,0,0,0.22)" : "none",
                zIndex: hoveredCard === idx ? 10 : "auto",
              }}
            >
              {/* Image area */}
              <div
                className="project-card-media relative flex h-50 w-full items-center justify-center overflow-hidden rounded-t-2xl"
                style={{
                  background: project.bg,
                }}
              >
                {/* Decorative shapes */}
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-black/15" />
                <div className="absolute bottom-5 left-5 h-20 w-20 rounded-full bg-white/8" />
                <div className="absolute -bottom-10 -left-10 h-30 w-30 rounded-full bg-white/10" />
              </div>

              {/* Card body */}
              <div
                className="relative rounded-b-2xl p-6 pb-3 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
                style={{
                  background: project.cardBg,
                }}
              >
                <div className="mb-2 font-['Playfair_Display',serif] text-xl font-bold text-[#1a1410]">
                  {project.title}
                </div>
                <p className="font-['DM_Sans',sans-serif] text-[13px] font-light leading-[1.65] text-[#666]">
                  {project.description}
                </p>

                {/* Arrow button */}
                 <Link href={project.link} target="_blank" rel="noopener noreferrer">
                <div className="mt-5 flex cursor-pointer items-center gap-2 font-['DM_Sans',sans-serif] text-xs font-medium uppercase tracking-[0.06em] text-[#1a1410]">
                  View Project
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1410] text-sm text-[#f5f0eb]">
                    →
                  </div>
                </div>
                </Link>
              </div>
              
            </div>
            
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="projects-divider relative z-10 mx-6 sm:mx-12 h-px bg-black/8" />

      {/* PROJECTS giant text */}
      <div className="projects-word relative z-10 flex items-end justify-center overflow-hidden pb-0 pt-2 leading-[0.85]">
        <div className="flex select-none items-center gap-0 font-['Playfair_Display',serif] text-[clamp(80px,15vw,220px)] font-black leading-[0.85] tracking-[-0.03em] text-[#1a1410]">
          {"PROJECTS".split("").map((char, i) => (
            <span
              key={i}
              className="inline-block cursor-default transition-all duration-300 ease-in-out"
              style={{
                color:
                  hoveredProjectChar === i
                    ? i % 2 === 1
                      ? "#ff5f15"
                      : "#ffffcd"
                    : i % 2 === 1
                      ? "#ffffcd"
                      : "#ff5f15",
                fontStyle: i === 3 ? "italic" : "normal",
                transform:
                  hoveredProjectChar === i
                    ? "translateY(-8px) rotate(-3deg)"
                    : "none",
              }}
              onMouseEnter={() => setHoveredProjectChar(i)}
              onMouseLeave={() => setHoveredProjectChar(null)}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
