"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { Project, projects } from "@/lib/data";
import { ProjectPreview } from "./ProjectPreview";

export function Projects() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section
      id="projects"
      style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 88px" }}
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="font-mono-code"
        style={{
          fontSize: "12px",
          color: "var(--accent)",
          fontWeight: 500,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Projects
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="font-display"
        style={{
          fontSize: "32px",
          fontWeight: 400,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          marginBottom: "28px",
        }}
      >
        Selected Work
      </motion.h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "30px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <ProjectRow
              project={project}
              isHovered={hoveredProject === project.name}
              onHoverStart={() => setHoveredProject(project.name)}
              onHoverEnd={() =>
                setHoveredProject((prev) =>
                  prev === project.name ? null : prev
                )
              }
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: {
  project: Project;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const openLive = () => {
    window.open(project.live, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={openLive}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLive();
        }
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative cursor-pointer"
      style={{
        padding: "24px 0",
        borderBottom: "1px solid var(--border)",
        borderLeft: isHovered
          ? "2px solid var(--text)"
          : "2px solid transparent",
        paddingLeft: isHovered ? "14px" : "0px",
        transition: "border-left-color 0.25s ease, padding-left 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
          marginBottom: "8px",
        }}
      >
        <div>
          <h3
            className="font-display"
            style={{
              fontSize: "22px",
              fontWeight: 400,
              color: "var(--text)",
              letterSpacing: "-0.01em",
              lineHeight: 1.2,
            }}
          >
            {project.name}
          </h3>
          <p
            className="font-mono-code"
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              marginTop: "3px",
            }}
          >
            {project.subtitle}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexShrink: 0,
            paddingTop: "4px",
          }}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub`}
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "flex",
                alignItems: "center",
                color: "var(--text-muted)",
                transition: "color 0.15s",
              }}
            >
              <GithubIcon size={14} />
            </a>
          )}
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3px",
              fontSize: "12px",
              color: "var(--text-muted)",
              transition: "color 0.15s",
            }}
          >
            Live <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      <p
        style={{
          fontSize: "13.5px",
          lineHeight: 1.7,
          color: "var(--text-muted)",
          marginBottom: "14px",
        }}
      >
        {project.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono-code"
            style={{
              fontSize: "11px",
              padding: "2px 8px",
              borderRadius: "4px",
              background: "var(--bg-subtle)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              display: "inline-block",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover-only floating preview emerging beside the card on desktop (xl+) */}
      <AnimatePresence>
        {isHovered && (
          <div className="hidden xl:block absolute left-[calc(100%+28px)] top-1/2 -translate-y-1/2 w-[340px] z-30 pointer-events-none">
            <ProjectPreview key={project.name} project={project} />
          </div>
        )}
      </AnimatePresence>

      {/* Hover-only inline preview emerging below the card on smaller screens */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden"
          >
            <ProjectPreview key={project.name} project={project} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
