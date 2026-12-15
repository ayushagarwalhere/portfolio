export const RESUME_LINK =
  "https://drive.google.com/file/d/1CzL5WySaT6ejFVQ3YNIsSqnYe4XV4OrE/view?usp=drivesdk";

export type Featured = {
  title: string;
  kicker: string;
  description: string;
  proof: string[];
  stack: string[];
  live: string;
  code: string;
  image: string;
  year: string;
};

export const featured: Featured[] = [
  {
    title: "Arcade",
    kicker: "Security workbench for AI-written code",
    description:
      "Coding agents ship fast and leave holes. Arcade scans a repo, maps its attack surface, shows the evidence behind every finding, then applies the fix and re-checks it before anything gets pushed.",
    proof: ["14 static rules", "CLI + MCP server", "SARIF for CI", "iOS / Android companion"],
    stack: ["Next.js", "TypeScript", "Python", "MCP"],
    live: "https://arcade-lemon-six.vercel.app/",
    code: "https://github.com/ayushagarwalhere/arcade",
    image: "/project-images/arcade.png",
    year: "2026",
  },
  {
    title: "Atmos",
    kicker: "Smoke-transport digital twin",
    description:
      "Every winter, crop fires in Punjab and Haryana turn into smog in Delhi. Atmos joins NASA fire detections, wind drift and PM2.5 stations into a live graph and forecasts what reaches Delhi, Chandigarh, Ludhiana and Lucknow.",
    proof: ["6 / 12 / 24 h forecasts", "Conformal intervals", "5 specialist agents", "Arrival backtests"],
    stack: ["React", "WebGL", "FastAPI", "XGBoost", "AWS Strands"],
    live: "https://atmos-rose-seven.vercel.app/",
    code: "https://github.com/ayushagarwalhere/atmos",
    image: "/project-images/atmos.png",
    year: "2026",
  },
  {
    title: "Company Brain",
    kicker: "Context graph that catches drift",
    description:
      "The plan changes in Slack, the ticket keeps the old one, and people build the old one. A FalkorDB graph of chat, tickets, PRs and docs that flags the gap and hands the current decision to people and coding agents over MCP.",
    proof: ["100 / 100 planted drifts", "39 ms graph query", "Slack + Discord bots", "MCP server"],
    stack: ["Python", "FalkorDB", "Cypher", "TypeScript", "MCP"],
    live: "https://companybrain-pi.vercel.app/",
    code: "https://github.com/ayushagarwalhere/company_brain",
    image: "/project-images/company-brain.png",
    year: "2026",
  },
];

export type ArchiveItem = {
  title: string;
  description: string;
  tag: string;
  link: string;
  image: string;
};

export const archive: ArchiveItem[] = [
  {
    title: "PRODYOGIKI'26",
    tag: "Fest platform · 2K+ users",
    description:
      "Registration, team creation and invite-code joining for the NITH tech fest. Dockerised on college servers and held 2K+ users.",
    link: "https://prody.nith.ac.in",
    image: "/project-images/prodyogiki.png",
  },
  {
    title: "Abhedya 5.0",
    tag: "Cryptic hunt · 500+ live",
    description:
      "Online cryptic hunt with real-time answer checks, dynamic scoring and a live leaderboard for 500+ simultaneous players.",
    link: "https://github.com/ayushagarwalhere/abhedya_2026",
    image: "/project-images/abhedya.png",
  },
  {
    title: "Procurlify",
    tag: "Tenders · bids · payments",
    description:
      "Lets organisations run tenders, evaluate bids and process payments with a transparent, secure trail.",
    link: "https://github.com/ayushagarwalhere/procurlify",
    image: "/project-images/procurlify.png",
  },
  {
    title: "Email Allotment Portal",
    tag: "NITH Computer Centre",
    description:
      "Secure authentication platform that streamlines student onboarding and document verification for the Computer Centre of NITH.",
    link: "https://github.com/ayushagarwalhere/emailallotment",
    image: "/project-images/emailallotment.png",
  },
  {
    title: "Hult Prize Campus",
    tag: "Event site · Next.js",
    description:
      "Official campus site for Hult Prize with dynamic event pages and team registration.",
    link: "https://hult-prize-iste-nith-ouoncwfoj-ayush-agarwals-projects-7f9608ec.vercel.app/",
    image: "/project-images/hult.png",
  },
  {
    title: "SFD & BMD Visualiser",
    tag: "Beam analysis · React",
    description:
      "Shear-force and bending-moment diagrams for simply supported beams with point loads and UDLs, all in the browser.",
    link: "https://github.com/ayushagarwalhere/beam_analysis.fastapi",
    image: "/project-images/sfd-bmd.png",
  },
];

const icon = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${p}`;

export const skills = [
  {
    id: "languages",
    label: "Languages",
    items: [
      ["JavaScript", icon("javascript/javascript-original.svg")],
      ["TypeScript", icon("typescript/typescript-original.svg")],
      ["Python", icon("python/python-original.svg")],
      ["Java", icon("java/java-original.svg")],
      ["C", icon("c/c-original.svg")],
      ["C++", icon("cplusplus/cplusplus-original.svg")],
      ["Go", icon("go/go-original.svg")],
      ["Solidity", icon("solidity/solidity-original.svg")],
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      ["PostgreSQL", icon("postgresql/postgresql-original.svg")],
      ["MongoDB", icon("mongodb/mongodb-original.svg")],
      ["Redis", icon("redis/redis-original.svg")],
      ["Firebase", icon("firebase/firebase-plain.svg")],
      ["Supabase", icon("supabase/supabase-original.svg")],
      ["Prisma", icon("prisma/prisma-original.svg")],
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      ["Node.js", icon("nodejs/nodejs-original.svg")],
      ["Express", icon("express/express-original.svg")],
      ["Gin", icon("go/go-original.svg")],
      ["FastAPI", icon("fastapi/fastapi-original.svg")],
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      ["React", icon("react/react-original.svg")],
      ["Next.js", icon("nextjs/nextjs-original.svg")],
      ["Vue", icon("vuejs/vuejs-original.svg")],
      ["Tailwind CSS", icon("tailwindcss/tailwindcss-original.svg")],
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    items: [
      ["Docker", icon("docker/docker-original.svg")],
      ["AWS", icon("amazonwebservices/amazonwebservices-plain-wordmark.svg")],
      ["Linux", icon("linux/linux-original.svg")],
      ["Vercel", icon("vercel/vercel-original.svg")],
      ["Netlify", icon("netlify/netlify-original.svg")],
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      ["Postman", icon("postman/postman-original.svg")],
      ["VS Code", icon("vscode/vscode-original.svg")],
      ["Figma", icon("figma/figma-original.svg")],
      ["Git", icon("git/git-original.svg")],
      ["GitHub", icon("github/github-original.svg")],
    ],
  },
] as const;

export const achievements = [
  {
    tag: "Cybersecurity",
    title: "First place, Capture The Flag",
    desc: "Won a competitive CTF by solving cryptography, web exploitation and reverse-engineering challenges against the clock.",
    year: "2024",
    badge: "Gold",
  },
  {
    tag: "DSA",
    title: "LeetCode-50 badge",
    desc: "Consistency badge; around 120 problems solved across all difficulties.",
    year: "2024",
    badge: "Verified",
  },
  {
    tag: "Academic",
    title: "Top 5% of class, NIT Hamirpur",
    desc: "Among the top 5% of the Computer Science batch with a CGPA of 8.8.",
    year: "2023",
    badge: "Honour",
  },
  {
    tag: "Certification",
    title: "Angela Yu Full-Stack Web Dev",
    desc: "The course where it started; it set my fundamentals for building on the web.",
    year: "2023",
    badge: "Certified",
  },
  {
    tag: "Production",
    title: "Shipped PRODYOGIKI'26",
    desc: "Deployed the tech-fest registration site on college servers with Docker for stable releases during the event.",
    year: "2023",
    badge: "Live",
    link: "https://prody.nith.ac.in",
  },
];

export const socials = [
  { platform: "GitHub", handle: "ayushagarwalhere", href: "https://github.com/ayushagarwalhere" },
  { platform: "LinkedIn", handle: "Ayush Agarwal", href: "https://www.linkedin.com/in/ayush-agarwal-b8196232a" },
  { platform: "Instagram", handle: "ayushagarwalhere", href: "https://www.instagram.com/ayushagarwalhere/?hl=en" },
];

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
