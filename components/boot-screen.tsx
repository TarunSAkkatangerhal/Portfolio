"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { bootLines } from "@/lib/data";

export function BootScreen({
  visible,
  onDone,
  shouldReduceMotion
}: {
  visible: boolean;
  onDone: () => void;
  shouldReduceMotion: boolean;
}) {
  const [bootStep, setBootStep] = useState(0);

  useEffect(() => {
    if (!visible) {
      return;
    }

    if (shouldReduceMotion) {
      onDone();
      return;
    }

    const stepTimer = setInterval(() => {
      setBootStep((current) => {
        if (current >= bootLines.length) {
          clearInterval(stepTimer);
          return current;
        }

        return current + 1;
      });
    }, 500);

    const exitTimer = setTimeout(() => {
      onDone();
    }, 2700);

    return () => {
      clearInterval(stepTimer);
      clearTimeout(exitTimer);
    };
  }, [visible, shouldReduceMotion, onDone]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[80] flex items-center justify-center px-5 backdrop-blur-xl"
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          initial={{ opacity: 1 }}
          style={{ backgroundColor: "var(--overlay-boot)" }}
        >
          <div className="glass-panel panel-outline signal-panel w-full max-w-2xl p-6 sm:p-8">
            <div className="relative z-[1]">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="mono text-xs uppercase tracking-[0.34em] text-accent/80">
                    Welcome Gate
                  </p>
                  <h1 className="headline mt-3 text-3xl font-semibold text-text">
                    Tarun Akkatangerhal
                  </h1>
                  <p className="mt-2 text-sm text-dim">
                    Aligning the personal signal floor.
                  </p>
                </div>
                <button
                  className="focus-ring themed-btn rounded-md px-4 py-2 text-sm text-dim hover:text-text"
                  onClick={onDone}
                  type="button"
                >
                  Enter
                </button>
              </div>

              <div className="grid gap-2 rounded-md themed-inset p-4">
                {bootLines.slice(0, bootStep).map((line) => (
                  <motion.p
                    animate={{ opacity: 1, y: 0 }}
                    className="mono text-sm text-code-green"
                    initial={{ opacity: 0, y: 8 }}
                    key={line}
                  >
                    &gt; {line}
                  </motion.p>
                ))}
                <p className="mono text-sm text-dim">
                  <span className="inline-block h-4 w-2 animate-blink rounded-sm bg-accent/80 align-middle" />
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
