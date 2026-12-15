export const RESUME_LINK =
  "https://drive.google.com/file/d/1mJb7v_5Fed_ckK96_jho_E-Yy5XhVjL7/view?usp=sharing";

export type Featured = {
  title: string;
  kicker: string;
  description: string;
  proof: string[];
  stack: string[];
  live: string;
  code: string;
  image: string;
  video: string;
  year: string;
};

export const featured: Featured[] = [
  {
    title: "Arcade",
    kicker: "Security workbench for AI-written code",
    description:
      "Coding agents ship fast and leave holes. Arcade scans a repo, maps its attack surface and shows the evidence for every finding. Fixes are previewed, approved, applied on an isolated branch and committed only if the re-check and the project's tests pass.",
    proof: ["14-rule scanner, SARIF out", "11 MCP tools for agents", "Network-off Docker sandbox", "CodeBERT FP filter, 0.78 AUC"],
    stack: ["TypeScript", "Electron", "Hono on AWS Lambda", "MCP", "PyTorch"],
    live: "https://arcade-lemon-six.vercel.app/",
    code: "https://github.com/ayushagarwalhere/arcade",
    image: "/project-images/arcade.png",
    video: "/project-videos/arcade.mp4",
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
    video: "/project-videos/atmos.mp4",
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
    video: "/project-videos/company-brain.mp4",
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
    title: "Headcount",
    tag: "Hackathon · Flagsmith CI",
    description:
      "A unit test for production experiments: boots a throwaway Flagsmith on every PR and fails it when an experiment stops counting users. Caught 13 of 13 planted faults; the baseline caught 0.",
    link: "https://ayushagarwalhere.github.io/headcount/",
    image: "/project-images/headcount.png",
  },
  {
    title: "PRODYOGIKI'26",
    tag: "Fest platform · 2K+ users",
    description:
      "Official registration platform for the NITH tech fest (Next.js, Express, Prisma, Redis, Docker): email verification, password recovery, teams and Redis rate limiting for 2,000+ participants.",
    link: "https://prody.nith.ac.in",
    image: "/project-images/prodyogiki.png",
  },
  {
    title: "Abhedya 5.0",
    tag: "Cryptic hunt · 500+ live",
    description:
      "Go backend (Gin, PostgreSQL, GORM, Redis) with a handler-service-repository design, OTP recovery and live leaderboards for 500+ concurrent players.",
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
      ["C++", icon("cplusplus/cplusplus-original.svg")],
      ["Go", icon("go/go-original.svg")],
      ["C", icon("c/c-original.svg")],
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
      ["Django", icon("django/django-plain.svg")],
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
      ["Electron", icon("electron/electron-original.svg")],
    ],
  },
  {
    id: "ai",
    label: "AI / ML",
    items: [
      ["PyTorch", icon("pytorch/pytorch-original.svg")],
      ["Scikit-learn", icon("scikitlearn/scikitlearn-original.svg")],
      ["NumPy", icon("numpy/numpy-original.svg")],
      ["Pandas", icon("pandas/pandas-original.svg")],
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
      ["GitHub Actions", icon("githubactions/githubactions-original.svg")],
      ["Playwright", icon("playwright/playwright-original.svg")],
      ["Postman", icon("postman/postman-original.svg")],
      ["VS Code", icon("vscode/vscode-original.svg")],
      ["Figma", icon("figma/figma-original.svg")],
      ["Git", icon("git/git-original.svg")],
      ["GitHub", icon("github/github-original.svg")],
    ],
  },
] as const;

export type Achievement = {
  tag: string;
  title: string;
  desc: string;
  year: string;
  badge: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    tag: "Cybersecurity",
    title: "1st in Cryptex CTF, every year",
    desc: "First position across all years in Cryptex, the Capture The Flag competition at NIT Hamirpur.",
    year: "2024–26",
    badge: "Gold",
  },
  {
    tag: "Open source",
    title: "Merged fix in GreedyBear (The Honeynet Project)",
    desc: "Found and fixed a Django admin crash: CowrieSession.__str__ called hex() on the None key of an unsaved object (PR #1141).",
    year: "2026",
    badge: "Merged",
    link: "https://github.com/GreedyBear-Project/GreedyBear/pull/1141",
  },
  {
    tag: "Open source",
    title: "Root-caused a Kubeflow Pipelines bug",
    desc: "Traced the blank DAG MiniMap to React Flow node measurements never being applied, so nodesInitialized stayed false (issue #14233).",
    year: "2026",
    badge: "Issue",
    link: "https://github.com/kubeflow/pipelines/issues/14233",
  },
  {
    tag: "Product",
    title: "Top 10 of 15,000+, Matiks PM competition",
    desc: "Ranked in the top 10 in a product management competition by Matiks.",
    year: "",
    badge: "Top 10",
  },
  {
    tag: "Leadership",
    title: "Coordinator, ISTE-NITH",
    desc: "Lead organiser for large technical events including Prodyogiki, Hult Prize and Hacktoberfest; coordinate institute-level competitions and initiatives.",
    year: "2025–now",
    badge: "Lead",
    link: "https://iste.nith.ac.in",
  },
  {
    tag: "Certifications",
    title: "Anthropic, McKinsey, Kaggle",
    desc: "Anthropic: Introduction to MCP and Building Effective Human-Agent Teams (Dec 2026) · McKinsey Forward Learning Program (Oct 2026) · Kaggle Intermediate ML (Aug 2026).",
    year: "2026",
    badge: "Certified",
  },
  {
    tag: "DSA",
    title: "LeetCode-50 badge",
    desc: "Consistency badge; around 120 problems solved across all difficulties.",
    year: "2024",
    badge: "Verified",
  },
];

export const socials = [
  { platform: "GitHub", handle: "ayushagarwalhere", href: "https://github.com/ayushagarwalhere" },
  { platform: "LinkedIn", handle: "Ayush Agarwal", href: "https://www.linkedin.com/in/ayush-agarwal-b8196232a" },
  { platform: "Instagram", handle: "ayushagarwalhere", href: "https://www.instagram.com/ayushagarwalhere/?hl=en" },
];

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
