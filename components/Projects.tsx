"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 80px" }}>
      <motion.p
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4 }}
        style={{
          fontSize: "12px", color: "var(--accent)", fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase" as const,
          marginBottom: "8px", fontFamily: "var(--font-geist-mono)",
        }}
      >
        Projects
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}
        style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "32px" }}
      >
        Things I&apos;ve built
      </motion.h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "30px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ name, description, tags, live, github }: (typeof projects)[0]) {
  return (
    <div
      style={{
        padding: "24px 0", borderBottom: "1px solid var(--border)",
        borderLeft: "2px solid transparent", paddingLeft: "0px",
        transition: "border-left-color 0.3s ease, padding-left 0.5s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderLeftColor = "var(--accent)";
        (e.currentTarget as HTMLElement).style.paddingLeft = "12px";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
        (e.currentTarget as HTMLElement).style.paddingLeft = "0px";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "10px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em" }}>{name}</h3>
        <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", color: "var(--text-muted)", transition: "color 0.15s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
            >
              <GithubIcon size={14} />
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "3px", fontSize: "12px", color: "var(--text-muted)", transition: "color 0.15s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
      <p style={{ fontSize: "12px", lineHeight: 1.65, color: "var(--text-muted)", marginBottom: "14px" }}>{description}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {tags.map((tag) => (
          <motion.span key={tag} whileHover={{ scale: 1.05, y: -1 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            style={{
              fontSize: "11px", padding: "2px 8px", borderRadius: "4px",
              background: "var(--bg-subtle)", border: "1px solid var(--border)",
              color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)", display: "inline-block",
            }}
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </div>
  );
}