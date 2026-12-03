"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { ResumeModal } from "./ResumeModal";
import { RESUME_DRIVE_FALLBACK_URL, RESUME_PATH } from "@/lib/config";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeAvailable, setResumeAvailable] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch(RESUME_PATH, { method: "HEAD" })
      .then((res) => setResumeAvailable(res.ok))
      .catch(() => setResumeAvailable(false));
  }, []);

  const handleOpenResume = () => {
    if (resumeAvailable) {
      setResumeOpen(true);
    } else {
      window.open(RESUME_DRIVE_FALLBACK_URL, "_blank", "noopener");
    }
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          borderBottom: "1px solid var(--border)",
          background: "var(--bg)",
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
          boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
          transition: "box-shadow 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        <motion.div
          style={{
            scaleX,
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "var(--accent)",
            transformOrigin: "0%",
          }}
        />
        <nav
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "0 24px",
            height: "52px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#"
            className="font-display italic"
            style={{
              fontSize: "18px",
              fontWeight: 400,
              letterSpacing: "-0.01em",
              color: "var(--text)",
            }}
          >
            Kunj Gupta
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div className="hidden sm:flex" style={{ gap: "20px" }}>
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    position: "relative",
                    fontSize: "13px",
                    paddingBottom: "2px",
                  }}
                  className="nav-link"
                >
                  {l.label}
                  <span className="nav-underline" />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={handleOpenResume}
              className="nav-link relative text-[13px] pb-[2px] cursor-pointer"
              style={{ background: "transparent", border: "none" }}
            >
              Resume
              <span className="nav-underline" />
            </button>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </>
  );
}
