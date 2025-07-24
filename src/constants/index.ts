import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs, aiml, dsa,
  c, cpp, vuejs, sass, expressjs, mysql, phaserjs, babylonjs, construct3, heroku, solidity, web3js, bootstrap, materialui, leetcode, codeforces
  , tcs, growpartner, resume, hastebin, social, blockchain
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
];

const services: TService[] = [
  {
    title: "Full-Stack Web Development",
    icon: web,
  },
  {
    title: "Competitive Programming & Algorithms",
    icon: dsa,
  },
  {
    title: "Game Development & Interactive 3D",
    icon: mobile,
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: backend,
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
  { name: "Phaser.js", icon: phaserjs },
  { name: "Git", icon: git },
  { name: "Web3.js", icon: web3js },
];

const experiences: TExperience[] = [
  {
    title: "Product Engineer \n(Web Game Developer)",
    companyName: "TCS",
    icon: tcs,
    iconBg: "#ffffff",
    date: "Oct 2020 - Present",
    points: [
      "Created multiple e-learning platform games using Phaser.js and THREE.js for grades 6 to 8 to assess Bloom’s Taxonomy skills",
      "Developed SDG 2 game focused on Sustainable Development Goals (SDGs)",
      "Engineered an adapter module forin-game data management, seamlessly integrating SCORM online and utilizing IndexedDB for offline storage.",
      "Built an award-winning tool that automates manual question generation from Adobe-exported SVG attributes, cutting process time by 99%.",
      "Technologies used - Javascript, Phaser.js, THREE.js, Babylon.js, Construct3"
    ],
  },
  {
    title: "Web Developer Intern",
    companyName: "Growpartner",
    icon: growpartner,
    iconBg: "#E6DEDD",
    date: "Sep 2021 - Nov 2021",
    points: [
      "Crowd efficient up-gradation from PHP to VueJs that Enhanced Speed and User experience",
      "Developed various landing pages, components, dashboards",
      "Technologies used - VueJs, Vuex, SASS, JavaScript , Bootstrap, Apexcharts"
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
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
  },
  {
    name: "E-CERTIFICATE SYSTEM [DAPP]",
    description:
      "DApp for secure certificate verification using React, Solidity, and Ethereum. Features include MetaMask auth, certificate request and verification, chat, and search module smart contracts.",
    tags: [
      {
        name: "solidity",
        color: "white-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "ethereum",
        color: "orange-text-gradient",
      },
    ],
    image: blockchain,
    sourceCodeLink: "https://github.com/akashghadge/Final-Year-Project-Blockchain",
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

export { services, technologies, experiences, testimonials, projects };
