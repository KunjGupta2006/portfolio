"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { links } from "@/lib/data";

const ease = [0.25, 0.1, 0.25, 1] as const;

export function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let typed: { destroy: () => void } | null = null;
    import("typed.js").then(({ default: Typed }) => {
      if (!typedRef.current) return;
      typed = new Typed(typedRef.current, {
        strings: ["Full-Stack Developer", "React Enthusiast"],
        typeSpeed: 55,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: "|",
      });
    });
    return () => typed?.destroy();
  }, []);

  return (
    <section id="about" style={{ maxWidth: "720px", margin: "0 auto", padding: "140px 24px 80px" }}>
      <div style={{ marginBottom: "32px" }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          style={{
            fontSize: "13px", color: "var(--accent)", fontWeight: 500,
            letterSpacing: "0.04em", textTransform: "uppercase",
            marginBottom: "16px", fontFamily: "var(--font-geist-mono)", minHeight: "20px",
          }}
        >
          <span ref={typedRef} />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          style={{
            fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700,
            letterSpacing: "-0.03em", lineHeight: 1.1, color: "var(--text)", marginBottom: "20px",
          }}
        >
          Hi, I&apos;m Kunj Gupta.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease }}
          style={{ fontSize: "16px", lineHeight: 1.7, color: "var(--text-muted)", maxWidth: "520px" }}
        >
          I build and ship full-stack web applications — from real-time
          communication platforms to AI-powered tools. I care about clean
          architecture, good DX, and things that actually work in production.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease }}
        style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
      >
        <motion.a
          href={`mailto:${links.email}`}
          whileHover={{ y: -2, boxShadow: "0 4px 16px rgba(37,99,235,0.25)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            padding: "8px 16px", background: "var(--accent)", color: "var(--border)",
            borderRadius: "6px", fontSize: "13px", fontWeight: 500,
          }}
        >
          <Mail size={13} /> Get in touch
        </motion.a>

<motion.a
  href={links.github}
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{
    y: -3,
    scale: 1.02,
    borderColor: "var(--text-muted)",
    color: "var(--text)",
  }}
  whileTap={{ scale: 0.98 }}
  transition={{type: "spring",stiffness: 300,damping: 20,}}
  style={{
    display: "inline-flex", alignItems: "center",
    gap: "6px",   padding: "8px 16px",    border: "1px solid var(--border)",
    borderRadius: "8px",    fontSize: "13px",   color: "var(--text-muted)",
    transition: "border-color 0.3s ease, color 0.3s ease",  cursor: "pointer",
  }}
>
  <GithubIcon size={13} />
  GitHub
  <ArrowUpRight size={11} />
</motion.a>

        <motion.a
          href={links.linkedin} target="_blank" rel="noopener noreferrer"
  whileHover={{
    y: -3,
    scale: 1.02,
    borderColor: "var(--text-muted)",
    color: "var(--text)",
  }}
  whileTap={{ scale: 0.98 }}
  transition={{type: "spring",stiffness: 300,damping: 20,}}
  style={{
    display: "inline-flex", alignItems: "center",
    gap: "6px",   padding: "8px 16px",    border: "1px solid var(--border)",
    borderRadius: "8px",    fontSize: "13px",   color: "var(--text-muted)",
    transition: "border-color 0.3s ease, color 0.3s ease",  cursor: "pointer",
  }}
>
          <LinkedinIcon size={13} /> LinkedIn <ArrowUpRight size={11} />
        </motion.a>
      </motion.div>
    </section>
  );
}