"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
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
          top: 0, left: 0, right: 0,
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
        <a href="#" style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text)" }}>
          Kunj Gupta
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div style={{ display: "flex", gap: "20px" }}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} style={{ position: "relative", fontSize: "13px", paddingBottom: "2px" }} className="nav-link">
                {l.label}
                <span className="nav-underline" />
              </a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}