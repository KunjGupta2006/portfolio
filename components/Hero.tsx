"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { links } from "@/lib/data";
import { RESUME_PATH, RESUME_DRIVE_FALLBACK_URL } from "@/lib/config";

const ease = [0.25, 0.1, 0.25, 1] as const;

export function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumeAvailable, setResumeAvailable] = useState(true);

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

  // Check if local PDF exists
  useEffect(() => {
    fetch(RESUME_PATH, { method: "HEAD" })
      .then((res) => setResumeAvailable(res.ok))
      .catch(() => setResumeAvailable(false));
  }, []);

  const handlePreview = useCallback(() => {
    if (resumeAvailable) {
      setResumeModalOpen(true);
    } else {
      window.open(RESUME_DRIVE_FALLBACK_URL, "_blank", "noopener");
    }
  }, [resumeAvailable]);

  const handleDownload = useCallback(() => {
    if (resumeAvailable) {
      const a = document.createElement("a");
      a.href = RESUME_PATH;
      a.download = "Kunj_Gupta_Resume.pdf";
      a.click();
    } else {
      window.open(RESUME_DRIVE_FALLBACK_URL, "_blank", "noopener");
    }
  }, [resumeAvailable]);

  return (
    <>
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

          <motion.button
            onClick={handlePreview}
            whileHover={{ y: -3, scale: 1.02, borderColor: "var(--text-muted)", color: "var(--text)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              display: "inline-flex", alignItems: "center",
              gap: "6px", padding: "8px 16px", border: "1px solid var(--border)",
              borderRadius: "8px", fontSize: "13px", color: "var(--text-muted)",
              transition: "border-color 0.3s ease, color 0.3s ease", cursor: "pointer",
              background: "transparent",
            }}
          >
            <FileText size={13} /> Resume
          </motion.button>

          <motion.button
            onClick={handleDownload}
            whileHover={{ y: -3, scale: 1.02, borderColor: "var(--text-muted)", color: "var(--text)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            title={resumeAvailable ? "Download resume as PDF" : "Opens in Google Drive"}
            style={{
              display: "inline-flex", alignItems: "center",
              gap: "6px", padding: "8px 16px", border: "1px solid var(--border)",
              borderRadius: "8px", fontSize: "13px", color: "var(--text-muted)",
              transition: "border-color 0.3s ease, color 0.3s ease", cursor: "pointer",
              background: "transparent",
            }}
          >
            <Download size={13} /> {resumeAvailable ? "Download" : "Drive ↗"}
          </motion.button>

          <motion.a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.02, borderColor: "var(--text-muted)", color: "var(--text)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              display: "inline-flex", alignItems: "center",
              gap: "6px", padding: "8px 16px", border: "1px solid var(--border)",
              borderRadius: "8px", fontSize: "13px", color: "var(--text-muted)",
              transition: "border-color 0.3s ease, color 0.3s ease", cursor: "pointer",
            }}
          >
            <GithubIcon size={13} /> GitHub <ArrowUpRight size={11} />
          </motion.a>

          <motion.a
            href={links.linkedin} target="_blank" rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.02, borderColor: "var(--text-muted)", color: "var(--text)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              display: "inline-flex", alignItems: "center",
              gap: "6px", padding: "8px 16px", border: "1px solid var(--border)",
              borderRadius: "8px", fontSize: "13px", color: "var(--text-muted)",
              transition: "border-color 0.3s ease, color 0.3s ease", cursor: "pointer",
            }}
          >
            <LinkedinIcon size={13} /> LinkedIn <ArrowUpRight size={11} />
          </motion.a>
        </motion.div>
      </section>

      {/* Resume Preview Modal */}
      {resumeModalOpen && (
        <ResumeModal onClose={() => setResumeModalOpen(false)} />
      )}
    </>
  );
}

function ResumeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="resume-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="resume-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="resume-modal-header">
          <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>
            Resume Preview
          </span>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "4px 10px",
              color: "var(--text-muted)",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            ESC
          </button>
        </div>
        <div className="resume-modal-body">
          <iframe
            src={`${RESUME_PATH}#toolbar=0&navpanes=0`}
            title="Resume Preview"
          />
        </div>
      </div>
    </div>
  );
}