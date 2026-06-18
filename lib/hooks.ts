"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Typewriter effect that cycles through an array of strings,
 * typing then deleting each one in sequence.
 */
export function useTypewriter(strings: string[], reducedMotion: boolean) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState(strings[0]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(strings[index]);
      return;
    }

    let frame: number | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let position = 0;
    let deleting = false;
    const value = strings[index];

    const tick = () => {
      setDisplayed(value.slice(0, position));

      if (!deleting && position < value.length) {
        position += 1;
        timeout = setTimeout(() => {
          frame = requestAnimationFrame(tick);
        }, 48);
        return;
      }

      if (!deleting) {
        deleting = true;
        timeout = setTimeout(() => {
          frame = requestAnimationFrame(tick);
        }, 1300);
        return;
      }

      if (position > 0) {
        position -= 1;
        timeout = setTimeout(() => {
          frame = requestAnimationFrame(tick);
        }, 24);
        return;
      }

      setIndex((current) => (current + 1) % strings.length);
    };

    tick();

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [index, reducedMotion, strings]);

  return displayed;
}

/**
 * Scroll-spy: watches section elements via IntersectionObserver
 * and returns the ID of the currently visible section.
 */
export function useScrollSpy(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const visibleSections = new Map<string, number>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        }

        // Pick the section with the highest intersection ratio
        let best = "";
        let bestRatio = 0;

        for (const [id, ratio] of visibleSections) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }

        if (best) {
          setActiveId(best);
        }
      },
      {
        rootMargin: "-10% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
      }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);

      if (element) {
        observerRef.current.observe(element);
      }
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}

/**
 * Play a short UI tone using the Web Audio API.
 * Returns a stable play function.
 */
export function useSoundEngine() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const enabledRef = useRef(false);

  const setEnabled = (value: boolean) => {
    enabledRef.current = value;
  };

  const play = (tone: "hover" | "open" | "success") => {
    if (!enabledRef.current || typeof window === "undefined") {
      return;
    }

    const context =
      audioContextRef.current ?? new window.AudioContext();

    audioContextRef.current = context;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    oscillator.type = tone === "success" ? "triangle" : "sine";
    oscillator.frequency.value =
      tone === "hover" ? 520 : tone === "open" ? 320 : 640;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(
      tone === "hover" ? 0.04 : 0.07,
      now + 0.01
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + (tone === "success" ? 0.25 : 0.12)
    );

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + (tone === "success" ? 0.25 : 0.12));
  };

  return { play, setEnabled };
}
