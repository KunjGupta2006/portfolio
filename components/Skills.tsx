"use client";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 80px" }}>
      <motion.p
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4 }}
        style={{
          fontSize: "12px", color: "var(--accent)", fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase" as const,
          marginBottom: "8px", fontFamily: "var(--font-geist-mono)",
        }}
      >
        Skills
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.05 }}
        style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "32px" }}
      >
        What I work with
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
        {Object.entries(skills).map(([category, items], i) => (
          <motion.div key={category}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <p style={{
              fontSize: "12px", fontWeight: 600, color: "var(--text)",
              letterSpacing: "0.04em", textTransform: "uppercase" as const,
              marginBottom: "12px", fontFamily: "var(--font-geist-mono)",
            }}>
              {category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {items.map((skill) => (
                <motion.span key={skill}
                  whileHover={{ scale: 1.06, y: -1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  style={{
                    fontSize: "12px", padding: "4px 10px", borderRadius: "5px",
                    border: "1px solid var(--border)", background: "var(--bg-subtle)",
                    color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)", display: "inline-block",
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