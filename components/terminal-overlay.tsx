"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import { projectCards } from "@/lib/data";

export function TerminalOverlay({
  open,
  onClose,
  theme,
  downloadResume,
  triggerMatrix
}: {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  downloadResume: () => void;
  triggerMatrix: () => void;
}) {
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "portal@tarun:~$ help",
    "Available commands: help, whoami, ls projects, curl resume, open contact, theme, matrix, clear, exit"
  ]);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    terminalInputRef.current?.focus();
  }, [open]);

  const appendTerminalOutput = (command: string, output: string[]) => {
    setTerminalLines((current) => [
      ...current,
      `portal@tarun:~$ ${command}`,
      ...output
    ]);
  };

  const runTerminalCommand = (rawValue: string) => {
    const command = rawValue.trim();

    if (!command) {
      return;
    }

    const normalized = command.toLowerCase();

    if (normalized === "clear") {
      setTerminalLines([]);
      return;
    }

    if (normalized === "exit") {
      appendTerminalOutput(command, ["Closing terminal overlay..."]);
      setTimeout(() => onClose(), 220);
      return;
    }

    if (normalized === "help") {
      appendTerminalOutput(command, [
        "help           list available commands",
        "whoami         reveal the operator",
        "ls projects    list showroom projects",
        "curl resume    trigger resume download",
        "open contact   jump to handshake protocol",
        "theme          display active theme",
        "matrix         run visual hack mode",
        "clear          clear terminal buffer",
        "exit           close terminal"
      ]);
      return;
    }

    if (normalized === "whoami") {
      appendTerminalOutput(command, [
        "Tarun Akkatangerhal // AI Engineer",
        "Bengaluru, Karnataka // ML, DL, Computer Vision, Generative AI",
        "Samsung PRISM intern // backend and database developer",
        "tarunsa0911@gmail.com // +91-9945690804"
      ]);
      return;
    }

    if (normalized === "ls projects") {
      appendTerminalOutput(command, projectCards.map((project) => `- ${project.title}`));
      return;
    }

    if (normalized === "curl resume") {
      appendTerminalOutput(command, ["Streaming resume artifact...", "Download initialized."]);
      downloadResume();
      return;
    }

    if (normalized === "open contact") {
      appendTerminalOutput(command, ["Routing to handshake protocol..."]);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (normalized === "theme") {
      appendTerminalOutput(command, [`Active theme: ${theme}`]);
      return;
    }

    if (normalized === "matrix") {
      appendTerminalOutput(command, ["Entering matrix mode for 10 seconds..."]);
      triggerMatrix();
      return;
    }

    appendTerminalOutput(command, [`Command not found: ${command}`, "Type \`help\` for options."]);
  };

  const handleTerminalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runTerminalCommand(terminalInput);
    setTerminalInput("");
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 top-0 z-[85] px-5 pt-20"
          exit={{ opacity: 0, y: -24 }}
          initial={{ opacity: 0, y: -24 }}
        >
          <div
            className="glass-panel panel-outline signal-panel mx-auto max-w-5xl"
            style={{ backgroundColor: "var(--overlay-terminal)" }}
          >
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--card-border)' }}>
              <div>
                <p className="mono text-xs uppercase tracking-[0.34em] text-accent/80">Secret Terminal</p>
                <p className="mt-1 text-sm text-dim">Try `help`, `ls projects`, `curl resume`, or `matrix`.</p>
              </div>
              <button
                className="focus-ring rounded-md themed-btn px-4 py-2 text-sm text-dim hover:text-text"
                onClick={onClose}
                type="button"
              >
                Close
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto px-5 py-5">
              {terminalLines.map((line, index) => (
                <p
                  className={clsx(
                    "mono text-sm leading-7",
                    line.startsWith("portal@tarun") ? "text-accent" : "text-code-green"
                  )}
                  key={`${line}-${index}`}
                >
                  {line}
                </p>
              ))}
            </div>

            <form
              className="px-5 py-4"
              onSubmit={handleTerminalSubmit}
              style={{ borderTop: "1px solid var(--card-border)" }}
            >
              <label className="flex items-center gap-3">
                <span className="mono text-sm text-accent">portal@tarun:~$</span>
                <input
                  className="focus-ring mono w-full bg-transparent text-sm text-text placeholder:text-dim/60"
                  onChange={(event) => setTerminalInput(event.target.value)}
                  placeholder="Enter command"
                  ref={terminalInputRef}
                  value={terminalInput}
                />
              </label>
            </form>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
