"use client";

import clsx from "clsx";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, RadioTower } from "lucide-react";
import type { ProjectCard } from "@/lib/data";

export function ProjectTile({
  project,
  reducedMotion,
  onOpen
}: {
  project: ProjectCard;
  reducedMotion: boolean;
  onOpen: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-40, 40], [4, -4]);
  const rotateY = useTransform(x, [-40, 40], [-4, 4]);

  return (
    <motion.button
      className="glass-panel panel-outline signal-panel group relative min-h-[420px] overflow-hidden p-0 text-left"
      data-cursor="Open"
      onClick={onOpen}
      onMouseMove={(event) => {
        if (reducedMotion) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - (bounds.left + bounds.width / 2));
        y.set(event.clientY - (bounds.top + bounds.height / 2));
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformPerspective: 1500
      }}
      type="button"
      whileHover={reducedMotion ? undefined : { y: -6 }}
    >
      <div className={clsx("absolute inset-0 bg-gradient-to-br opacity-80 transition duration-500 group-hover:scale-105", project.accent)} />
      <div className="relative z-[1] flex min-h-[420px] flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-xs uppercase tracking-[0.3em] text-accent/80">
              {project.codename}
            </p>
            <p className="mt-3 inline-flex rounded-md themed-tag px-3 py-1 text-xs uppercase tracking-[0.22em] text-dim">
              {project.category}
            </p>
          </div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-auto">
          <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-dim">
            <RadioTower className="h-4 w-4 text-secondary" />
            <span>{project.status}</span>
          </div>

          <h3 className="headline text-3xl font-semibold leading-tight text-text">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-text/75">{project.tagline}</p>

          <div className="mt-6 grid gap-3">
            <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--card-border)" }}>
              <span className="text-sm text-dim">Primary metric</span>
              <span className="mono text-sm text-accent">{project.metrics}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((item) => (
                <span
                  className="rounded-md themed-tag px-2.5 py-1 text-xs text-text/80"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
