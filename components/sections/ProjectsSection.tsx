"use client";

import { useRef, useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  tag: string;
  desc: string;
  stack: string[];
  accent: string;
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    title: "YojanaCheck",
    tag: "AI / RAG",
    desc: "Government scheme eligibility system where citizens upload certificates to get an Eligible/Not Eligible report with reasons and missing documents across 4 schemes. Features an English + Hindi OCR reader and a ChromaDB + Gemini RAG checker enforced by Python income and age rules.",
    stack: ["React", "FastAPI", "Python", "OCR", "RAG", "ChromaDB", "Gemini"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/YojanaCheck",
    live: "#",
  },
  {
    title: "DevGuide",
    tag: "MERN / AI",
    desc: "W3Schools style AI-powered coding documentation platform with 48 topics, bookmarks, progress tracking, and a live HTML/CSS/JS 'Try it' runner. Features a context-aware LangFlow + GeminiAI tutor with server-side key protection, 10 req/min IP rate limiting.",
    stack: ["MongoDB", "Express", "React", "Node.js", "LangFlow", "Gemini API", "JWT"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/DevGuide",
    live: "#",
  },
  {
    title: "Krushi Seva Kendra",
    tag: "AgriTech",
    desc: "Bilingual (English/Marathi) online agri store and admin portal where farmers browse products, order, and pay online across 54 REST endpoints. Features Razorpay payments with server-side verification and an order status workflow.",
    stack: ["React", "Node.js", "Express.js", "Firestore", "Razorpay"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/Krushi-Seva-Kendra",
    live: "#",
  },
  {
    title: "NearKart",
    tag: "Full-Stack",
    desc: "Full-stack local neighbourhood shop directory where residents discover nearby shops by category, rating, or product, and owners list shops for free.",
    stack: ["Python", "Flask", "SQLite", "JavaScript", "HTML/CSS", "Render"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/NearKart",
    live: "#",
  },
];

// Add more projects inside this array to display them when "View More" is clicked
const moreProjects: Project[] = [
  {
    title: "AI Token Inspector",
    tag: "Chrome Extension",
    desc: "Privacy-first Manifest V3 Chrome Extension that embeds real-time token counting, context window tracking, API cost estimation, and 6-dimensional prompt quality scoring into 11 AI chat platforms (ChatGPT, Claude, Gemini, DeepSeek, Cursor) with zero external servers.",
    stack: ["JavaScript", "Manifest V3", "Shadow DOM", "Chrome APIs", "HTML/CSS"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/Token-Inspector",
    live: "https://github.com/AdityaGore2960/Token-Inspector/releases",
  },
  {
    title: "SyncVerse",
    tag: "Real-Time Collab",
    desc: "Full-stack real-time collaborative document editing platform built with React, TipTap, Node.js, Socket.io, and MongoDB. Features live multi-user co-authoring, cursor/presence tracking, 'Follow Collaborator' viewport sync, snapshot version history, RBAC, and in-room team chat.",
    stack: ["React", "TipTap", "Node.js", "Socket.io", "MongoDB", "Zustand"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/Sync-Verse",
    live: "#",
  },
  {
    title: "Music-Nest",
    tag: "Music",
    desc: "A full-stack music streaming web application inspired by Spotify. Stream free, legal music powered by the Jamendo API, create playlists, and enjoy real-time listening features.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Jamendo API"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/Music-Nest",
    live: "#",
  },
  {
    title: "Net-Stream",
    tag: "Netflix Clone",
    desc: "A full-stack Netflix-inspired streaming discovery application built with React, Node.js, Express, MongoDB, and the TMDB API.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "TMDB API"],
    accent: "#9333EA",
    github: "https://github.com/AdityaGore2960/Net-Stream",
    live: "#",
  },
];

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="group relative flex flex-col border border-gray-200 shadow-md rounded-xl p-7 hover:border-accent/30 hover:shadow-xl transition-all duration-300 bg-white h-full">
      {/* Top row */}
      <div className="mb-4">
        <span
          className="text-[10px] font-black uppercase tracking-[0.25em] px-2.5 py-1 rounded-sm"
          style={{ background: `${p.accent}18`, color: p.accent }}
        >
          {p.tag}
        </span>
      </div>

      <h3 className="font-sans font-black text-charcoal text-xl mb-2 group-hover:text-accent transition-colors duration-200">
        {p.title}
      </h3>
      <p className="text-mid-gray text-sm leading-relaxed mb-5">{p.desc}</p>

      {/* Stack pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {p.stack.map((s) => (
          <span
            key={s}
            className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-page-bg text-charcoal rounded-sm"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Links / Buttons */}
      <div className="flex items-center gap-3 mt-auto">
        <a
          href={p.github}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 border border-gray-200 rounded-md text-charcoal hover:border-accent hover:text-accent transition-all duration-300"
        >
          <Github size={14} />
          <span>GitHub</span>
        </a>
        <a
          href={p.live}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 bg-charcoal text-white rounded-md hover:bg-accent hover:shadow-md transition-all duration-300"
        >
          <ExternalLink size={14} />
          <span>Live</span>
        </a>
      </div>

      {/* Hover accent bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }}
      />
    </article>
  );
}

export default function ProjectsSection() {
  const [showMore, setShowMore] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    if (showMore) {
      setShowMore(false);
      requestAnimationFrame(() => {
        buttonRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } else {
      setShowMore(true);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 border-t-2 border-charcoal scroll-mt-20"
      aria-labelledby="projects-heading"
    >
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3">
        02 — Featured Projects
      </p>
      <h2
        id="projects-heading"
        className="font-serif font-black text-charcoal leading-tight mb-12"
        style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
      >
        Things I've <span className="text-accent">built.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
        {showMore && moreProjects.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>

      {showMore && moreProjects.length === 0 && (
        <p className="mt-7 text-center text-sm text-mid-gray">
          More projects coming soon.
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <button
          ref={buttonRef}
          type="button"
          onClick={handleToggle}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-6 py-3 border border-gray-200 rounded-md text-charcoal hover:border-accent hover:text-accent transition-all duration-300"
        >
          <span>{showMore ? "Show Less" : "View More"}</span>
          {showMore ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>
    </section>
  );
}
