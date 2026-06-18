"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";
import { useEffect, useState } from "react";

export function CustomCursor({
  hasFinePointer,
  shouldReduceMotion
}: {
  hasFinePointer: boolean;
  shouldReduceMotion: boolean;
}) {
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorActive, setCursorActive] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const cursorOuterX = useSpring(cursorX, { stiffness: 240, damping: 28, mass: 0.5 });
  const cursorOuterY = useSpring(cursorY, { stiffness: 240, damping: 28, mass: 0.5 });

  useEffect(() => {
    const updateViewport = () =>
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight
      });

    updateViewport();
    window.addEventListener("resize", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    if (!hasFinePointer || shouldReduceMotion) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };

    const onOver = (event: MouseEvent) => {
      const element = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, input, textarea"
      );

      if (!element) {
        setCursorLabel(null);
        return;
      }

      setCursorLabel(element.dataset.cursor ?? "View");
    };

    const onDown = () => setCursorActive(true);
    const onUp = () => setCursorActive(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [cursorX, cursorY, hasFinePointer, shouldReduceMotion]);

  const cursorLabelLeft = Math.min(
    Math.max(cursorPosition.x + 18, 12),
    Math.max(viewportSize.width - 180, 12)
  );
  const cursorLabelTop = Math.min(
    Math.max(cursorPosition.y + 18, 12),
    Math.max(viewportSize.height - 42, 12)
  );

  if (!hasFinePointer || shouldReduceMotion) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none fixed z-[90] hidden rounded-full border border-accent/50 bg-accent/20 shadow-[0_0_30px_rgba(0,240,255,0.24)] md:block",
          cursorActive ? "h-16 w-16" : "h-12 w-12"
        )}
        style={{
          x: cursorOuterX,
          y: cursorOuterY,
          translateX: "-50%",
          translateY: "-50%"
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[91] hidden h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_20px_rgba(0,240,255,0.8)] md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%"
        }}
      />
      <AnimatePresence>
        {cursorLabel ? (
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="pointer-events-none fixed z-[92] hidden max-w-[10rem] truncate whitespace-nowrap rounded-full themed-tag px-3 py-1 text-[0.7rem] uppercase tracking-[0.28em] text-text md:block"
            exit={{ opacity: 0, scale: 0.9 }}
            initial={{ opacity: 0, scale: 0.9 }}
            style={{
              left: cursorLabelLeft,
              top: cursorLabelTop
            }}
          >
            {cursorLabel}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
