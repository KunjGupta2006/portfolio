"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

const ROLE_FILTERS = [
  { id: "All", label: "All" },
  { id: "Full-Stack", label: "Full-Stack" },
  { id: "Backend", label: "Backend" },
  { id: "Frontend", label: "Frontend" },
  { id: "ML & Core CS", label: "ML & CS" },
] as const;

type FilterId = (typeof ROLE_FILTERS)[number]["id"];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("All");

  const filteredGroups = skillGroups.filter((group) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Full-Stack") {
      return ["Languages", "Frontend", "Backend", "Data", "DevOps"].includes(
        group.roleGroup
      );
    }
    if (activeFilter === "Backend") {
      return ["Backend", "Data", "Languages", "DevOps"].includes(
        group.roleGroup
      );
    }
    if (activeFilter === "Frontend") {
      return ["Frontend", "Languages", "DevOps"].includes(group.roleGroup);
    }
    return ["ML & Core CS", "Languages"].includes(group.roleGroup);
  });

  return (
    <section
      id="skills"
      style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 88px" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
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
            Skills
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="font-display"
            style={{
              fontSize: "32px",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "var(--text)",
            }}
          >
            What I work with
          </motion.h2>
        </div>

        {/* Minimal underline tabs */}
        <div className="flex flex-wrap gap-4 pb-1">
          {ROLE_FILTERS.map((filter) => {
            const selected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className="relative pb-1 text-xs font-mono-code transition-colors cursor-pointer"
                style={{
                  color: selected ? "var(--text)" : "var(--text-muted)",
                  background: "transparent",
                  border: "none",
                }}
              >
                {filter.label}
                {selected && (
                  <motion.span
                    layoutId="skillFilterUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-[1px]"
                    style={{ background: "var(--text)" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {filteredGroups.map((group) => (
          <motion.div
            key={group.category}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p
              className="font-mono-code"
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              {group.category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {group.items.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                  className="font-mono-code"
                  style={{
                    fontSize: "12px",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    border: "1px solid var(--border)",
                    background: "var(--bg-subtle)",
                    color: "var(--text-muted)",
                    display: "inline-block",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
