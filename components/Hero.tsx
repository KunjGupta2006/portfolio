"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { HERO_ROLES, links } from "@/lib/data";
import { RESUME_PATH, RESUME_DRIVE_FALLBACK_URL } from "@/lib/config";
import { ResumeModal } from "./ResumeModal";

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
        strings: HERO_ROLES,
        typeSpeed: 48,
        backSpeed: 26,
        backDelay: 1900,
        loop: true,
        showCursor: true,
        cursorChar: "|",
      });
    });
    return () => typed?.destroy();
  }, []);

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
      <section
        id="about"
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "140px 24px 88px",
        }}
      >
        <div style={{ marginBottom: "32px" }}>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease }}
            className="font-mono-code"
            style={{
              fontSize: "12px",
              color: "var(--accent)",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "16px",
              minHeight: "20px",
            }}
          >
            <span ref={typedRef} />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="font-display"
            style={{
              fontSize: "clamp(42px, 6.5vw, 64px)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "var(--text)",
              marginBottom: "20px",
            }}
          >
            Hi, I&apos;m <span className="italic">Kunj Gupta.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease }}
            style={{
              fontSize: "15px",
              lineHeight: 1.75,
              color: "var(--text-muted)",
              maxWidth: "540px",
            }}
          >
            Computer Science undergraduate shipping production full-stack
            systems — from concurrency-safe Prisma &amp; Razorpay backends and
            WebRTC real-time apps to responsive client sites, grounded in DSA and
            foundational Supervised ML.
          </motion.p>
        </div>

        {/* Clean Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32, ease }}
          style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
        >
          <motion.a
            href={`mailto:${links.email}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              background: "var(--accent)",
              color: "var(--bg)",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            <Mail size={13} /> Get in touch
          </motion.a>

          <motion.button
            type="button"
            onClick={handlePreview}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              fontSize: "13px",
              color: "var(--text-muted)",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <FileText size={13} /> Resume
          </motion.button>

          <motion.button
            type="button"
            onClick={handleDownload}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            title={
              resumeAvailable ? "Download resume PDF" : "Opens in Google Drive"
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              fontSize: "13px",
              color: "var(--text-muted)",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <Download size={13} /> {resumeAvailable ? "Download" : "Drive ↗"}
          </motion.button>

          <motion.a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              fontSize: "13px",
              color: "var(--text-muted)",
            }}
          >
            <GithubIcon size={13} /> GitHub <ArrowUpRight size={11} />
          </motion.a>

          <motion.a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 16px",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              fontSize: "13px",
              color: "var(--text-muted)",
            }}
          >
            <LinkedinIcon size={13} /> LinkedIn <ArrowUpRight size={11} />
          </motion.a>
        </motion.div>
      </section>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </>
  );
}
