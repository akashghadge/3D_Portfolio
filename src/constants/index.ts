import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
  TSkillGroup,
  TCredential,
  TEducation,
} from "../types";

import {
  backend,
  web,
  aiml,
  dsa,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  nodejs,
  mongodb,
  git,
  docker,
  cpp,
  vuejs,
  sass,
  mysql,
  phaserjs,
  web3js,
  tcs,
  qode,
  growpartner,
  hastebin,
  social,
  blockchain,
  agentPager,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "project",
    title: "Project",
  },
  {
    id: "achievements",
    title: "Credentials",
  },
];

const services: TService[] = [
  {
    title: "Backend, APIs & Data",
    icon: backend,
  },
  {
    title: "Full-Stack Web Development",
    icon: web,
  },
  {
    title: "AI & LLM Engineering",
    icon: aiml,
  },
  {
    title: "Competitive Programming & Algorithms",
    icon: dsa,
  },
];

const technologies: TTechnology[] = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "C++", icon: cpp },
  { name: "React JS", icon: reactjs },
  { name: "Vue JS", icon: vuejs },
  { name: "SASS", icon: sass },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "MySQL", icon: mysql },
  { name: "Docker", icon: docker },
  { name: "Phaser.js", icon: phaserjs },
  { name: "Git", icon: git },
  { name: "Web3.js", icon: web3js },
];

const skillGroups: TSkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "C++", "Java", "SQL", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["FastAPI", "Celery", "Node.js", "Express", "REST APIs", "GraphQL"],
  },
  {
    title: "Data",
    items: [
      "PostgreSQL",
      "Redis",
      "KeyDB",
      "Parquet",
      "MongoDB",
      "MySQL",
      "pandas",
      "NumPy",
    ],
  },
  {
    title: "Infrastructure",
    items: ["GCP", "AWS", "Docker", "Nginx", "Linux server administration", "Git"],
  },
  {
    title: "AI & ML",
    items: [
      "OpenAI, Claude & Gemini APIs",
      "RAG",
      "LangChain",
      "Hugging Face",
      "QLoRA",
      "AI agents",
      "MCP",
      "PyTorch",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Vue.js", "Next.js", "Redux", "WebGL"],
  },
];

const experiences: TExperience[] = [
  {
    title: "Software Engineer",
    companyName: "Qode Advisors LLP · Mumbai",
    icon: qode,
    iconBg: "#151030",
    date: "Apr 2026 - Present",
    points: [
      "Built QAP, the firm's client investment platform, end to end (frontend, backend, database and infrastructure): client onboarding, fund flows, a staff admin console and security hardening.",
      "Designed and own the backend services and APIs behind the firm's quant strategy platform, used by the research team to run backtests.",
      "Migrated the platform off another team's PostgreSQL onto its own instance using WAL replication, moving reads first and then writes, with no downtime.",
      "Built a CLI tool researchers use to back up 6–7 TB of datasets, too large for automated sync, to S3-compatible storage, with job tracking and restore.",
      "Own the client-facing portfolio dashboard (Next.js, PostgreSQL) serving 50+ clients across a ₹500+ crore ($60M+) book, plus a Redis-backed monitoring service and terminal UI for the execution desk.",
      "Tech: Python, FastAPI, PostgreSQL, Redis, Celery, Vue.js, Next.js",
    ],
  },
  {
    title: "Product Development Engineer",
    companyName: "Tata Consultancy Services (TCS iON) · Mumbai, Pune",
    icon: tcs,
    iconBg: "#ffffff",
    date: "Oct 2023 - Apr 2026",
    groups: [
      {
        title: "Generative AI",
        points: [
          "Built and shipped a generative AI tool that helps subject experts create assessment questions from their own approved content, cutting down their manual work.",
          "Worked on it end to end, from document search and answer quality checks to deployment and monitoring in production.",
        ],
      },
      {
        title: "Product Engineering",
        points: [
          "Built and shipped 10+ production web applications across TCS iON's learning and assessment platform, reaching hundreds of thousands of students.",
          "Built Node.js/Express services and REST APIs behind assessment delivery and learner data storage.",
          "Designed reusable UI templates that cut new application setup time by 30% and were adopted across projects.",
          "Built interactive e-learning games with Phaser.js and THREE.js for grades 6 to 8, plus an adapter for in-game data that syncs with SCORM online and falls back to IndexedDB offline.",
          "Built a tool that generates assessment questions from Adobe-exported SVG attributes, cutting that manual work by 99%.",
          "Mentored 3–5 junior developers and set the team's code review standards. Recognized with the Best Game Developer, Best Buddy Reviewer and Least Defect Rate awards.",
        ],
      },
    ],
    points: [
      "Tech: Python, FastAPI, RAG, React, Node.js, Express, WebGL, Phaser.js, THREE.js",
    ],
  },
  {
    title: "Web Developer Intern",
    companyName: "Growpartner",
    icon: growpartner,
    iconBg: "#E6DEDD",
    date: "Sep 2021 - Nov 2021",
    points: [
      "Helped migrate the product's frontend from PHP to Vue.js, making it faster and easier to use.",
      "Built landing pages, reusable components and dashboards.",
      "Tech: Vue.js, Vuex, SASS, JavaScript, Bootstrap, ApexCharts",
    ],
  },
];

const certifications: TCredential[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    detail: "Amazon Web Services · Nov 2026 – Nov 2029",
    link: "https://www.credly.com/badges/ffaf78bb-527a-4304-9231-f417299f3206",
    linkLabel: "Verify",
  },
  {
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    detail: "Udemy · Dec 2026",
    link: "https://www.udemy.com/certificate/UC-f6b27c2a-a031-4a46-bc18-419768cbf77d/",
    linkLabel: "Verify",
  },
];

const achievements: TCredential[] = [
  {
    title: "TCS CodeVita Season 10",
    detail: "Ranked 368 of 136,054",
    link: "https://drive.google.com/file/d/18s-Rrz7-IJyjS4KTrGcorDqF4R7zGwyJ/view?usp=sharing",
    linkLabel: "Result",
  },
  {
    title: "TCS Global Competitive Coding Contest",
    detail: "Ranked 99th · Feb 2024",
  },
  {
    title: "Google Kick Start, Round G 2022",
    detail: "Ranked 946 of 12,300+ (top 7.69%)",
    link: "https://drive.google.com/file/d/1GdHtWIS6ElKuLJxQdi6zIyQJvXW1cMyX/view?usp=sharing",
    linkLabel: "Result",
  },
  {
    title: "LeetCode Knight",
    detail: "Rating 1952 (top 3.2%)",
    link: "https://leetcode.com/akash_ghadge/",
    linkLabel: "Profile",
  },
  {
    title: "Codeforces Specialist",
    detail: "Max rating 1461",
    link: "https://codeforces.com/profile/akashghadge",
    linkLabel: "Profile",
  },
  {
    title: "CodeChef 4★",
    detail: "Max rating 1914",
    link: "https://www.codechef.com/users/ashghadge",
    linkLabel: "Profile",
  },
];

const education: TEducation = {
  school: "Government College of Engineering and Research, Avasari Khurd",
  location: "Pune, Maharashtra",
  degree: "Bachelor of Engineering in Computer Engineering",
  date: "Aug 2019 – May 2023",
  points: [
    "CGPA: 9 / 10",
    "Honours in Artificial Intelligence",
    "Ranked 1st of 79 in third year (TE)",
  ],
};

const testimonials: TTestimonial[] = [];

const projects: TProject[] = [
  {
    name: "Agent Pager",
    description:
      "An open-source Claude Code plugin for Windows. It shows every running AI agent session in one always-on-top window, alerts you when one finishes, fails or needs input, and lets you switch to it with one key. All session data stays on your machine.",
    tags: [
      {
        name: "powershell",
        color: "blue-text-gradient",
      },
      {
        name: "wpf",
        color: "pink-text-gradient",
      },
      {
        name: "claude-code",
        color: "orange-text-gradient",
      },
    ],
    image: agentPager,
    sourceCodeLink: "https://github.com/akashghadge/agent-pager",
    liveLink: "https://agent-pager.akashghadge.com",
  },
  {
    name: "Social Media App",
    description:
      "A MERN web app on Render with secure JWT authentication, enabling CRUD operations on posts with likes, comments, and followships. Real-time private messaging uses socket.io. Built with React, Redux, SASS, Node.js, and MongoDB for a scalable, interactive user experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
    ],
    image: social,
    sourceCodeLink: "https://github.com/akashghadge/Social-Media-App",
    liveLink: "https://social-media-app-sigma-dun.vercel.app",
  },
  {
    name: "E-CERTIFICATE SYSTEM [DAPP]",
    description:
      "Certificate verification backed by the Ethereum blockchain, built with React, Solidity and Web3. Includes MetaMask wallet sign-in, certificate request and verification workflows, chat, and search, all as smart contracts.",
    tags: [
      {
        name: "solidity",
        color: "orange-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "web3",
        color: "pink-text-gradient",
      },
    ],
    image: blockchain,
    sourceCodeLink: "https://github.com/akashghadge/Final-Year-Project-Blockchain",
    liveLink: "https://blockchain-based-certification.onrender.com/",
  },
  {
    name: "HASTEBIN CLONE",
    description:
      "A Hastebin-inspired code sharing platform built with Vue and Node.js, allowing users to create and share code snippets easily via unique URLs. The application features syntax highlighting with highlight.js, secure data storage in MongoDB, and is hosted on render for reliable access.",
    tags: [
      {
        name: "vue",
        color: "green-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: hastebin,
    sourceCodeLink: "https://github.com/akashghadge/hastebin-clone-vue",
  },
];

export {
  services,
  technologies,
  skillGroups,
  experiences,
  certifications,
  achievements,
  education,
  testimonials,
  projects,
};
