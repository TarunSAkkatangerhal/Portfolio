import { Code2, Github, Linkedin } from "lucide-react";
import { socialLinks } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2
};

export function Footer() {
  return (
    <footer className="section-shell pb-12 pt-4">
      <div className="glass-panel panel-outline signal-panel px-5 py-5">
        <div className="relative z-[1] flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mono text-xs uppercase tracking-[0.32em] text-dim">
              End of signal
            </p>
            <p className="headline mt-3 text-2xl font-semibold text-text">
              Tarun Akkatangerhal. AI systems with a pulse.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.label];
              return (
                <a
                  aria-label={link.label}
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md themed-btn text-dim transition hover:text-accent"
                  data-cursor={link.label}
                  href={link.href}
                  key={link.label}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                </a>
              );
            })}
          </div>
        </div>

        <div
          className="relative z-[1] mt-5 flex flex-col gap-2 border-t pt-4 text-xs text-dim sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--card-border)" }}
        >
          <p>Terminal, matrix, theme shift, and scroll progress are online.</p>
          <p>&copy; {new Date().getFullYear()} Tarun Akkatangerhal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
