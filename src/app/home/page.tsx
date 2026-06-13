"use client";

import { useState } from "react";
import Cursor from "@/src/components/customCursor";

const categories = [
  {
    id: "languages",
    label: "Programming Languages",
    skills: [
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "C",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      },
      {
        name: "C++",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "Go",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      },
      {
        name: "Solidity",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Redis",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
      },
      {
        name: "Firebase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      },
      {
        name: "Supabase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
      },
      {
        name: "Prisma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Frameworks",
    skills: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "Gin",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
      },
      {
        name: "FastAPI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Frameworks",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Vue",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    skills: [
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
      },
      {
        name: "Netlify",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      {
        name: "Postman",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      },
      {
        name: "VS Code",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
    ],
  },
];

interface Skill {
  name: string;
  icon: string;
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div
      className="w-28 h-28 flex flex-col items-center justify-center gap-4 border border-neutral-800
     rounded-lg sm:hover:border-neutral-600 sm:hover:bg-neutral-900 transition-all duration-200
     md:border-neutral-800 md:hover:border-neutral-600 md:hover:bg-neutral-900
     border-neutral-600 bg-neutral-900"
    >
      <img
        src={skill.icon}
        alt={skill.name}
        className="w-14 h-14 grayscale brightness-50 sm:hover:grayscale-0 sm:hover:brightness-100 transition
        md:grayscale md:brightness-50 md:hover:grayscale-0 md:hover:brightness-100
        grayscale-0 brightness-100"
      />
      <span className="text-xs uppercase tracking-widest text-neutral-400 text-center">
        {skill.name}
      </span>
    </div>
  );
}

export default function PortfolioPage() {
  const [activeId, setActiveId] = useState<string | null>("languages");

  const current = categories.find((c) => c.id === activeId);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-neutral-300 font-mono">
      {/* Cursor */}

      {/* Header */}

      <header className="border-b border-neutral-900 px-6 sm:px-12 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-end">
          <div>
            <p className="text-xs tracking-[0.35em] text-neutral-600 mb-3">
              STUDENT DEVELOPER
            </p>

            <h1 className="text-6xl font-serif text-white"></h1>
          </div>

          <p className="text-sm text-neutral-500 text-left sm:text-right max-w-xs leading-relaxed">
            Building things for the web —
            <br />
            from system design to pixel detail.
            <br />
            <span className="text-neutral-700">Open to remote.</span>
          </p>
        </div>
      </header>

      {/* Stats */}

      <div className="border-b border-neutral-900 bg-[#090909] px-6 sm:px-12 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 sm:gap-10 text-sm">
          <div>
            <span className="text-neutral-200">SOPHOMORE</span>
          </div>

          <div>
            <span className="text-neutral-200">NIT HAMIRPUR</span>
          </div>

          <div>
            <span className="text-neutral-200">OPEN SOURCE CONTRIBUTOR</span>
          </div>

          <div>
            <span className="text-neutral-200">LOOKING FOR OPPORTUNITIES</span>
          </div>
        </div>
      </div>

      {/* Body */}

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row px-6 sm:px-12">
        {/* Sidebar */}

        <aside className="w-full sm:w-64 border-b sm:border-b-0 sm:border-r border-neutral-900 pt-10 sm:pt-12 pb-8 sm:pb-0 pr-0 sm:pr-10">
          <p className="text-lg tracking-[0.35em] text-neutral-700 mb-8 font-semibold">
            EXPERTISE
          </p>

          <nav className="flex flex-col space-y-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`text-left text-md transition-colors
                ${
                  activeId === cat.id
                    ? "text-white before:content-['→'] before:mr-2"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Skills Section */}

        <section className="flex-1 pl-0 sm:pl-14 pt-8 sm:pt-12">
          {current && (
            <>
              <p className="text-sm tracking-[0.35em] text-neutral-600 mb-10">
                {current.label.toUpperCase()}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {current.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
