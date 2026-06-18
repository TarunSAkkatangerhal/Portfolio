"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { SectionHeading } from "./section-heading";
import { skillCategories, skillNodes, type SkillCategory } from "@/lib/data";

export function SkillsSection({
  shouldReduceMotion,
  playTone
}: {
  shouldReduceMotion: boolean;
  playTone: (tone: "hover" | "open" | "success") => void;
}) {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("All");
  const [activeSkill, setActiveSkill] = useState(skillNodes[0]?.id ?? "");

  const filteredSkills = useMemo(() => {
    if (skillFilter === "All") {
      return skillNodes;
    }

    return skillNodes.filter((node) => node.category === skillFilter);
  }, [skillFilter]);

  const activeSkillNode =
    skillNodes.find((node) => node.id === activeSkill) ?? filteredSkills[0] ?? skillNodes[0];

  return (
    <section className="section-gap section-shell" id="skills">
      <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr]">
        <SectionHeading
          description="Every listed skill is visible as a bar, so the page reads like an instrument panel instead of a hidden menu."
          eyebrow="Capability Matrix"
          label="Bars / Stack"
          title="AI, vision, backend, web, and fundamentals on one readable board."
        />

        <div className="grid gap-5 xl:grid-cols-[1fr_280px]">
          <div className="glass-panel panel-outline signal-panel p-4 sm:p-5">
            <div className="relative z-[1] mb-5 flex flex-wrap gap-2">
              {skillCategories.map((category) => (
                <button
                  className={clsx(
                    "focus-ring rounded-md border px-3 py-2 text-xs uppercase tracking-[0.2em] transition",
                    skillFilter === category
                      ? "border-accent/50 bg-accent/12 text-accent shadow-orb"
                      : "themed-btn text-dim hover:text-text"
                  )}
                  data-cursor={category}
                  key={category}
                  onClick={() => {
                    setSkillFilter(category);
                    setActiveSkill(
                      category === "All"
                        ? skillNodes[0]?.id ?? ""
                        : skillNodes.find((node) => node.category === category)?.id ?? ""
                    );
                    playTone("hover");
                  }}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative z-[1] grid gap-3 max-h-[480px] overflow-y-auto pr-1 custom-scroll">
              {filteredSkills.map((node, index) => (
                <motion.button
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx(
                    "signal-row focus-ring grid gap-3 p-4 text-left transition hover:border-accent/35",
                    activeSkill === node.id && "border-accent/40 bg-accent/10"
                  )}
                  data-cursor="Inspect"
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  key={node.id}
                  onClick={() => {
                    setActiveSkill(node.id);
                    playTone("hover");
                  }}
                  transition={{ delay: shouldReduceMotion ? 0 : index * 0.035 }}
                  type="button"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="headline text-xl font-semibold text-text">{node.title}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-dim">
                        {node.category}
                      </p>
                    </div>
                    <span className="mono text-sm text-accent">
                      {node.proficiency.toFixed(0)}%
                    </span>
                  </div>

                  <div className="bar-track">
                    <motion.div
                      animate={{ width: `${node.proficiency}%` }}
                      className="bar-fill"
                      initial={{ width: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: "easeOut" }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {node.tools.map((tool) => (
                      <span
                        className="rounded-md themed-tag px-2.5 py-1 text-xs text-text/80"
                        key={tool}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <aside className="glass-panel panel-outline signal-panel p-5">
            <div className="relative z-[1]">
              <p className="mono text-xs uppercase tracking-[0.32em] text-accent/80">
                Selected Signal
              </p>
              <h3 className="headline mt-4 text-3xl font-semibold text-text">
                {activeSkillNode.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-dim">{activeSkillNode.label}</p>

              <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--card-border)" }}>
                <p className="text-xs uppercase tracking-[0.24em] text-dim">Proof</p>
                <p className="mt-3 text-sm leading-7 text-text/80">{activeSkillNode.proof}</p>
              </div>

              <div className="mt-6 grid gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dim">Readiness</span>
                  <span className="mono text-sm text-text">
                    {activeSkillNode.proficiency.toFixed(0)} / 100
                  </span>
                </div>
                <div className="bar-track">
                  <motion.div
                    animate={{ width: `${activeSkillNode.proficiency}%` }}
                    className="bar-fill"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
                  />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
