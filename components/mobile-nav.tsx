"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { SectionLink } from "@/lib/data";

export function MobileNav({
  open,
  onClose,
  sectionLinks,
  activeSection
}: {
  open: boolean;
  onClose: () => void;
  sectionLinks: readonly SectionLink[];
  activeSection: string;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[70] backdrop-blur-xl lg:hidden"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          style={{ backgroundColor: "var(--overlay-mobile-nav)" }}
        >
          <motion.nav
            animate={{ x: 0 }}
            className="flex h-full flex-col justify-center gap-3 p-6"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <button
              aria-label="Close menu"
              className="focus-ring absolute right-6 top-6 rounded-md themed-btn p-3 text-dim hover:text-text"
              onClick={onClose}
              type="button"
            >
              <X className="h-6 w-6" />
            </button>

            <p className="mono mb-4 text-xs uppercase tracking-[0.32em] text-accent/80">
              Navigate
            </p>

            {sectionLinks.map((link) => (
              <a
                className={clsx(
                  "focus-ring w-full rounded-md border px-5 py-4 text-xl font-medium transition",
                  activeSection === link.id
                    ? "border-accent/45 bg-accent/12 text-accent"
                    : "themed-btn text-dim hover:text-text"
                )}
                href={`#${link.id}`}
                key={link.id}
                onClick={onClose}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
