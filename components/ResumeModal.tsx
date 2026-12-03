"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { RESUME_DRIVE_FALLBACK_URL, RESUME_PATH } from "@/lib/config";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="resume-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="resume-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-header">
              <div className="flex items-center gap-2">
                <FileText size={15} style={{ color: "var(--accent)" }} />
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Kunj_Gupta_Resume.pdf
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PATH}
                  download="Kunj_Gupta_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border transition-opacity hover:opacity-85"
                  style={{
                    background: "var(--accent)",
                    color: "var(--bg)",
                    borderColor: "var(--accent)",
                  }}
                >
                  <Download size={12} />
                  Download
                </a>

                <a
                  href={RESUME_DRIVE_FALLBACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs border transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  Google Drive
                  <ExternalLink size={12} />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-1.5 rounded-md border transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                    background: "transparent",
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              <iframe
                src={`${RESUME_PATH}#toolbar=0&navpanes=0`}
                title="Resume Preview"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
