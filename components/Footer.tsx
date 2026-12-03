"use client";

import { motion } from "framer-motion";
import { RESUME_DRIVE_FALLBACK_URL } from "@/lib/config";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="font-mono-code"
      style={{
        borderTop: "1px solid var(--border)",
        maxWidth: "720px",
        margin: "0 auto",
        padding: "20px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>
        Kunj Gupta © {new Date().getFullYear()}
      </p>
      <a
        href={RESUME_DRIVE_FALLBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{ fontSize: "12px", color: "var(--text-muted)" }}
      >
        Resume ↗
      </a>
    </motion.footer>
  );
}
