"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ProjectCard } from "@/lib/data";

export function ProjectModal({
  project,
  onClose,
  downloadResume
}: {
  project: ProjectCard | null;
  onClose: () => void;
  downloadResume: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          animate={{ opacity: 1 }}
          aria-label={`${project.title} project details`}
          aria-modal="true"
          className="fixed inset-0 z-[75] overflow-y-auto px-5 py-16 backdrop-blur-xl"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          role="dialog"
          style={{ backgroundColor: "var(--overlay-modal)" }}
        >
          <div className="mx-auto max-w-5xl">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel panel-outline signal-panel p-5 sm:p-7"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.08 }}
            >
              <div className="relative z-[1]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="mono text-xs uppercase tracking-[0.32em] text-accent/80">
                      {project.codename} / {project.status}
                    </p>
                    <h3 className="headline mt-4 text-4xl font-semibold leading-tight text-text sm:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-dim">
                      {project.tagline}
                    </p>
                  </div>
                  <button
                    aria-label="Close project details"
                    className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md themed-btn text-dim hover:text-text"
                    onClick={onClose}
                    ref={closeButtonRef}
                    type="button"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className={clsx("mt-8 rounded-md border bg-gradient-to-br p-6 sm:p-8", project.accent)} style={{ borderColor: "var(--card-border)" }}>
                  <p className="max-w-3xl text-xl leading-8 text-text">{project.outcome}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        className="rounded-md themed-tag px-3 py-1.5 text-sm text-text"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[0.68fr_0.32fr]">
                  <div className="grid gap-3">
                    {project.detail.map((paragraph, index) => (
                      <div
                        className="signal-row p-5 text-sm leading-7 text-dim"
                        key={paragraph}
                      >
                        <span className="mono mr-3 text-accent">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                        {paragraph}
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3">
                    <div className="signal-row p-5">
                      <p className="mono text-xs uppercase tracking-[0.3em] text-dim">Metric</p>
                      <p className="mt-3 text-lg font-medium text-text">{project.metrics}</p>
                    </div>
                    <div className="signal-row p-5">
                      <p className="mono text-xs uppercase tracking-[0.3em] text-dim">Conversation</p>
                      <p className="mt-3 text-sm leading-7 text-dim">
                        Pair this build with the full resume for role-specific interviews,
                        internship conversations, or technical walkthroughs.
                      </p>
                    </div>
                    <button
                      className="focus-ring inline-flex w-full items-center justify-center gap-3 rounded-md border border-accent/40 bg-accent/12 px-5 py-3 text-sm font-medium text-accent shadow-orb"
                      onClick={downloadResume}
                      type="button"
                    >
                      Download resume
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
