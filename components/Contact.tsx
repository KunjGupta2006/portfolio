"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { links } from "@/lib/data";
import { RESUME_DRIVE_FALLBACK_URL } from "@/lib/config";

export function Contact() {
  return (
    <section
      id="contact"
      style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 120px" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        style={{ borderTop: "1px solid var(--border)", paddingTop: "64px" }}
      >
        <p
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
          Contact
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: "32px",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "12px",
          }}
        >
          Let&apos;s work together
        </h2>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.65,
            color: "var(--text-muted)",
            maxWidth: "460px",
            marginBottom: "28px",
          }}
        >
          Open to Software Engineering internships, Full-Stack / Backend /
          Frontend roles, and freelance builds.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <ContactLink
            href={`mailto:${links.email}`}
            icon={<Mail size={14} />}
            label="kunjg536@gmail.com"
          />
          <ContactLink
            href={links.github}
            icon={<GithubIcon size={14} />}
            label="github.com/KunjGupta2006"
            external
          />
          <ContactLink
            href={links.linkedin}
            icon={<LinkedinIcon size={14} />}
            label="linkedin.com/in/kunjgupta536"
            external
          />
          <ContactLink
            href={RESUME_DRIVE_FALLBACK_URL}
            icon={<FileText size={14} />}
            label="Resume (Google Drive)"
            external
          />
        </div>
      </motion.div>
    </section>
  );
}

function ContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        color: "var(--text-muted)",
        width: "fit-content",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "var(--text)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")
      }
    >
      {icon}
      {label}
      {external && <ArrowUpRight size={12} />}
    </motion.a>
  );
}
