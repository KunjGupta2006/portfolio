"use client";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }}
      style={{
        borderTop: "1px solid var(--border)",
        maxWidth: "720px", margin: "0 auto", padding: "20px 24px",
        display: "flex", justifyContent: "center", alignItems: "center",
      }}
    >
      <p style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
        Kunj Gupta © {new Date().getFullYear()}
      </p>
    </motion.footer>
  );
}