"use client";

import clsx from "clsx";
import {
  BarChart3,
  Fingerprint,
  Home,
  Landmark,
  Mail,
  Rocket,
  Signal,
  TerminalSquare
} from "lucide-react";
import type { ReactNode } from "react";
import type { SectionLink } from "@/lib/data";

const sectionIcons: Record<string, ReactNode> = {
  hero: <Home className="h-4 w-4" />,
  about: <Signal className="h-4 w-4" />,
  skills: <BarChart3 className="h-4 w-4" />,
  projects: <Rocket className="h-4 w-4" />,
  journey: <Landmark className="h-4 w-4" />,
  contact: <Mail className="h-4 w-4" />
};

function DockButton({
  href,
  label,
  icon,
  onClick,
  active
}: {
  href?: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  const className = clsx(
    "focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border transition",
    active
      ? "border-accent/50 bg-accent/12 text-accent shadow-orb"
      : "themed-btn text-dim hover:text-text"
  );

  if (href) {
    return (
      <a
        aria-label={label}
        className={className}
        data-cursor={label}
        href={href}
        title={label}
      >
        {icon}
      </a>
    );
  }

  return (
    <button
      aria-label={label}
      className={className}
      data-cursor={label}
      onClick={onClick}
      title={label}
      type="button"
    >
      {icon}
    </button>
  );
}

export function Dock({
  sectionLinks,
  terminalOpen,
  onToggleTerminal,
  activeSection
}: {
  sectionLinks: readonly SectionLink[];
  terminalOpen: boolean;
  onToggleTerminal: () => void;
  activeSection: string;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden lg:block">
      <div className="glass-panel panel-outline signal-panel flex flex-col gap-2 p-2">
        <DockButton
          active={activeSection === "hero"}
          href="#hero"
          icon={<Fingerprint className="h-4 w-4" />}
          label="Identity"
        />
        {sectionLinks
          .filter((link) => link.id !== "hero")
          .map((link) => (
            <DockButton
              active={activeSection === link.id}
              href={`#${link.id}`}
              icon={sectionIcons[link.id]}
              key={link.id}
              label={link.label}
            />
          ))}
        <DockButton
          active={terminalOpen}
          icon={<TerminalSquare className="h-4 w-4" />}
          label="Terminal"
          onClick={onToggleTerminal}
        />
      </div>
    </div>
  );
}
