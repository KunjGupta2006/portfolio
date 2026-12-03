export interface Project {
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  live: string;
  github?: string;
  badge: string;
  domainLabel: string;
  accentColor: string;
  previewImage: string;
}

export interface SkillGroup {
  category: string;
  roleGroup: "Languages" | "Frontend" | "Backend" | "Data" | "DevOps" | "ML & Core CS";
  items: string[];
}

export const HERO_ROLES = [
  "Full-Stack Engineer",
  "Backend & Systems Builder",
  "Frontend & Motion Crafter",
  "CS Undergrad · ML Explorer",
];

export const projects: Project[] = [
  {
    name: "Shree Kunj Farms",
    subtitle: "Production Business Website · Client Delivery",
    description:
      "Designed, developed, and deployed the complete web presence for a working traditional dairy farm business on a custom .in domain — owning requirements, mobile-first responsive UI, semantic markup, and production Vercel deployment.",
    highlights: [
      "End-to-end independent client delivery on custom .in domain",
      "Mobile-first responsive interface with performance-conscious rendering",
      "Clean product storytelling for Bilona Ghee & farm-fresh offerings",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Client Work"],
    live: "https://shreekunjfarms.in",
    badge: "Client Project · Live",
    domainLabel: "shreekunjfarms.in",
    accentColor: "#10B981",
    previewImage: "/projects/shreekunj.png",
  },
  {
    name: "Atelier",
    subtitle: "Custom-Design T-Shirt E-Commerce Platform",
    description:
      "Full-stack custom apparel e-commerce platform architected on a relational Prisma/PostgreSQL schema with a real-time Konva.js design editor, Clerk webhook identity sync, and concurrency-safe Razorpay inventory transactions.",
    highlights: [
      "Real-time Konva.js mockup editor for custom artwork positioning",
      "Atomic Prisma transactions guaranteeing exactly-once stock decrement",
      "Signed Clerk & Razorpay webhooks + full admin inventory panel",
    ],
    tags: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Konva.js",
      "Zustand",
      "Razorpay",
      "Clerk",
      "Cloudinary",
    ],
    live: "https://theme-store-ebon.vercel.app/",
    github: "https://github.com/KunjGupta2006/theme-store",
    badge: "Full-Stack · E-Commerce",
    domainLabel: "theme-store-ebon.vercel.app",
    accentColor: "#6366F1",
    previewImage: "/projects/atelier.webp",
  },
  {
    name: "Echo",
    subtitle: "Real-Time Chat & Video Calling Platform",
    description:
      "Full-stack messaging and peer-to-peer video calling platform with sub-100ms delivery via Socket.io and WebRTC signaling — featuring cookie-based JWT auth, live presence tracking, and Zustand state synchronization.",
    highlights: [
      "WebRTC P2P video calling with Socket.io offer/answer/ICE signaling",
      "Cookie-based JWT auth securing every REST & socket endpoint",
      "Consistent Zustand state layer for chat history & live presence",
    ],
    tags: [
      "React",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "WebRTC",
      "JWT",
    ],
    live: "https://echo-aixf.onrender.com/",
    github: "https://github.com/KunjGupta2006/Echo",
    badge: "Real-Time · WebRTC",
    domainLabel: "echo-aixf.onrender.com",
    accentColor: "#0EA5E9",
    previewImage: "/projects/echo.webp",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    roleGroup: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "C++", "C", "SQL", "Python"],
  },
  {
    category: "Frontend & Motion",
    roleGroup: "Frontend",
    items: [
      "React.js",
      "Next.js (App Router)",
      "Zustand",
      "Tailwind CSS",
      "Framer Motion",
      "Konva.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend & Real-Time",
    roleGroup: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "Socket.io",
      "WebRTC",
      "JWT & Session Auth",
      "Webhooks",
      "Clerk",
    ],
  },
  {
    category: "Databases & ORMs",
    roleGroup: "Data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "Mongoose",
      "Supabase",
      "MySQL",
    ],
  },
  {
    category: "Platforms & Tools",
    roleGroup: "DevOps",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "Railway",
      "Postman",
      "Razorpay",
      "Cloudinary",
    ],
  },
  {
    category: "ML & Core CS",
    roleGroup: "ML & Core CS",
    items: [
      "Supervised Machine Learning (NPTEL)",
      "Python ML Foundations",
      "Data Structures & Algorithms (180+ LeetCode)",
      "OOP",
      "DBMS",
      "System Design Fundamentals",
    ],
  },
];

export const links = {
  github: "https://github.com/KunjGupta2006",
  linkedin: "https://www.linkedin.com/in/kunjgupta536/",
  email: "kunjg536@gmail.com",
  live: "https://kunjgupta.com",
};
