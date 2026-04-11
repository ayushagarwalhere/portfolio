"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import DotBackground from "@/src/components/dotBackground";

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
    link: "https://github.com/ayushagarwalhere/procurlify",
    image: "/project-images/procurlify.png",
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
    link: "https://github.com/ayushagarwalhere/emailallotment",
    image: "/project-images/emailallotment.png",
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
    link: "https://hult-prize-iste-nith-ouoncwfoj-ayush-agarwals-projects-7f9608ec.vercel.app/",
    image: "/project-images/hult.png",
  },
  {
    id: 4,
    title: "Abhedya 5.0 Online Cryptic Hunt",
    description:
      "Abhedya 5.0 is a full-stack online cryptic hunt platform built for high-concurrency events, with real-time challenge validation, dynamic scoring, and live leaderboard updates. Its architecture is optimized for low-latency gameplay and stable performance, supporting 500+ simultaneous participants during active competition windows.",
    bg: "#e9c46a",
    accent: "#f4a261",
    tilt: "7deg",
    cardBg: "#fffdf5",
    link: "https://github.com/ayushagarwalhere/abhedya_2026",
    image: "/project-images/abhedya.png",
  },
  {
    id: 5,
    title: "SFD & BMD Visualiser",
    description:
      "A modern, self-contained web application for analyzing simply supported beams with point loads and uniformly distributed loads (UDLs). Built entirely with React frontend - no backend required!",
    accent: "#457b9d",
    tilt: "-3deg",
    cardBg: "#f0f8fa",
    link: "https://github.com/ayushagarwalhere/beam_analysis.fastapi",
    image: "/project-images/sfd-bmd.png",
  },
  {
    id: 6,
    title: "PRODYOGIKI'26",
    description:
      "PRODYOGIKI'26 is a full-featured technical fest platform that combines immersive frontend experiences with a robust backend for event operations. It includes scalable registration flows, team creation, invite-code based joining, and secure team code workflows, while reliably handling 2K+ users. The system is containerized with Docker for dependable deployment, high availability, and efficient server resource usage.",
    bg: "#c77dff",
    accent: "#7b2d8b",
    tilt: "6deg",
    cardBg: "#fdf4ff",
    link: "https://prody.nith.ac.in",
    image: "/project-images/prodyogiki.png",
  },
];

const RESUME_LINK =
  "https://drive.google.com/file/d/1CzL5WySaT6ejFVQ3YNIsSqnYe4XV4OrE/view?usp=drivesdk";

export default function ProjectsPage() {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [hoveredProjectChar, setHoveredProjectChar] = useState<number | null>(
    null,
  );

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

        <div className="flex items-center gap-4 sm:gap-8">
          <Link
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 mt-2 text-sm font-bold tracking-tight transition-colors duration-200 hover:text-white"
          >
            Resume
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <span className="rotate-270"></span>
            <h1 className="relative z-10 text-gray-200 mt-2 text-sm font-bold tracking-tight">
              ⬅ &nbsp; &nbsp; Back to home
            </h1>
          </Link>
        </div>
      </header>

      {/* Projects grid */}
      <div className="projects-grid relative z-10 px-6 pb-10 pt-8 sm:px-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-in-out hover:-translate-y-1"
              style={{ background: project.cardBg }}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) =>
                    prev === project.id ? null : project.id,
                  )
                }
                className="project-card-media relative block h-56 w-full overflow-hidden"
                aria-label={`Highlight image for ${project.title}`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className={`object-cover object-center transition-all duration-300 ${
                    activeImage === project.id
                      ? "md:grayscale-0 md:brightness-110"
                      : "md:grayscale md:brightness-75 md:group-hover:grayscale-0 md:group-hover:brightness-105"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-transparent md:bg-black/30 md:group-hover:bg-black/10" />
              </button>

              <div className="relative p-6 pb-4">
                <div className="mb-2 font-['Playfair_Display',serif] text-xl font-bold text-[#1a1410]">
                  {project.title}
                </div>
                <p className="font-['DM_Sans',sans-serif] text-[13px] font-light leading-[1.65] text-[#666]">
                  {project.description}
                </p>

                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
