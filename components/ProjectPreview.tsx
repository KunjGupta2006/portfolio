"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/lib/data";

interface PreviewMeta {
  title: string | null;
  description: string | null;
  screenshotUrl: string | null;
}

const previewCache = new Map<string, PreviewMeta>();

export function ProjectPreview({ project }: { project: Project }) {
  const [meta, setMeta] = useState<PreviewMeta | null>(() =>
    previewCache.get(project.live) ?? null
  );
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (previewCache.has(project.live)) return;

    let cancelled = false;
    fetch(`/api/preview?url=${encodeURIComponent(project.live)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PreviewMeta | null) => {
        if (cancelled || !data) return;
        previewCache.set(project.live, data);
        setMeta(data);
      })
      .catch(() => {
        if (!cancelled) setImgError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [project.live]);

  const showScreenshot = Boolean(meta?.screenshotUrl) && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -12, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="rounded-lg border overflow-hidden shadow-xl"
      style={{
        background: "var(--bg)",
        borderColor: "var(--border)",
      }}
    >
      {/* Minimal Header */}
      <div
        className="flex items-center justify-between gap-3 px-3.5 py-2 border-b"
        style={{
          background: "var(--bg-subtle)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="text-[11px] font-mono-code truncate"
          style={{ color: "var(--text-muted)" }}
        >
          {project.domainLabel}
        </span>
        <span
          className="inline-flex items-center gap-1 text-[11px] font-mono-code shrink-0"
          style={{ color: "var(--text)" }}
        >
          Live <ArrowUpRight size={11} />
        </span>
      </div>

      {/* 16:10 Landing Page Screenshot */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ background: "var(--bg-subtle)" }}
      >
        {showScreenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={meta!.screenshotUrl!}
            alt={`${project.name} landing page preview`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {(!showScreenshot || !imgLoaded) && (
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <span
              className="text-[10px] font-mono-code uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {!imgError && !meta ? "Loading preview..." : project.badge}
            </span>
            <div>
              <div
                className="font-display text-2xl leading-tight mb-1"
                style={{ color: "var(--text)" }}
              >
                {project.name}
              </div>
              <div
                className="text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {project.subtitle}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
