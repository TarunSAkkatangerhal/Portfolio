"use client";

import clsx from "clsx";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import {
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Download,
  Menu,
  MoonStar,
  ScanLine,
  Sparkles,
  SunMedium,
  TerminalSquare,
  Zap
} from "lucide-react";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  capabilityStrips,
  heroMetrics,
  identityBars,
  journeyMoments,
  philosophyCards,
  profileImagePath,
  projectCards,
  rotatingRoles,
  sectionLinks,
  type ProjectCard,
  type ThemeMode
} from "@/lib/data";
import { useScrollSpy, useTypewriter } from "@/lib/hooks";

import { BootScreen } from "./boot-screen";
import { ContactSection } from "./contact-section";
import { CustomCursor } from "./custom-cursor";
import { Dock } from "./dock";
import { Footer } from "./footer";
import { MobileNav } from "./mobile-nav";
import { ProjectModal } from "./project-modal";
import { ProjectTile } from "./project-tile";
import { SectionHeading } from "./section-heading";
import { SkillsSection } from "./skills-section";
import { TerminalOverlay } from "./terminal-overlay";

const BackgroundScene = dynamic(
  () => import("./background-scene").then((module) => module.BackgroundScene),
  {
    ssr: false
  }
);

function ProfilePhoto() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="profile-frame group">
      {!imageFailed ? (
        <Image
          alt="Tarun Akkatangerhal in a futuristic AI engineering workspace"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          fill
          onError={() => setImageFailed(true)}
          priority
          sizes="(max-width: 639px) 82vw, (max-width: 1279px) 18rem, 17rem"
          src={profileImagePath}
        />
      ) : (
        <div className="photo-fallback">
          <div>
            <p className="headline text-7xl font-semibold text-gradient">TA</p>
            <p className="mono mt-5 text-xs uppercase tracking-[0.32em] text-accent/80">
              Portrait channel
            </p>
          </div>
        </div>
      )}

      {!imageFailed ? (
        <>
          <div aria-hidden="true" className="profile-image-shade" />
          <div className="profile-image-caption">
            <div>
              <p className="mono text-[0.62rem] uppercase tracking-[0.28em] text-cyan-100/75">
                Identity channel
              </p>
              <p className="mt-1 text-sm font-semibold text-white">AI systems online</p>
            </div>
            <BadgeCheck className="h-5 w-5 shrink-0 text-cyan-200" />
          </div>
        </>
      ) : null}
    </div>
  );
}

export function PortalShell() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [themeFlash, setThemeFlash] = useState(false);
  const [bootVisible, setBootVisible] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectCard | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [crtMode, setCrtMode] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  const audioContextRef = useRef<AudioContext | null>(null);
  const matrixTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30
  });

  const sectionIds = useMemo(() => sectionLinks.map((link) => link.id), []);
  const activeSection = useScrollSpy(sectionIds);
  const roleLabel = useTypewriter(rotatingRoles, shouldReduceMotion);

  const heroTiltX = useMotionValue(0);
  const heroTiltY = useMotionValue(0);
  const heroRotateX = useTransform(heroTiltY, [-40, 40], [4, -4]);
  const heroRotateY = useTransform(heroTiltX, [-40, 40], [-4, 4]);

  const themeIcon =
    theme === "dark" ? (
      <MoonStar className="h-4 w-4" />
    ) : (
      <SunMedium className="h-4 w-4" />
    );

  const handleBootDone = useCallback(() => {
    setBootVisible(false);
  }, []);

  useEffect(() => {
    setTheme("dark");
    window.localStorage.setItem("tarun-portal-theme", "dark");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("tarun-portal-theme", theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const updatePointer = () => setHasFinePointer(media.matches);

    updatePointer();
    media.addEventListener("change", updatePointer);

    return () => {
      media.removeEventListener("change", updatePointer);
    };
  }, []);

  useEffect(() => {
    if (!hasFinePointer) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, [hasFinePointer]);

  useEffect(() => {
    const keys = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a"
    ];
    const pressed: string[] = [];

    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.key) return;

      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "t") {
        event.preventDefault();
        setTerminalOpen((current) => !current);
        return;
      }

      if (event.key === "Escape") {
        setCrtMode(false);
        setTerminalOpen(false);
        setMobileMenuOpen(false);
      }

      pressed.push(event.key.length === 1 ? event.key.toLowerCase() : event.key);

      if (pressed.length > keys.length) {
        pressed.shift();
      }

      if (pressed.join("|") === keys.join("|")) {
        setCrtMode(true);
        setLiveMessage("Konami code accepted. CRT takeover enabled.");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!themeFlash) {
      return;
    }

    const timer = setTimeout(() => {
      setThemeFlash(false);
    }, 620);

    return () => {
      clearTimeout(timer);
    };
  }, [themeFlash]);

  useEffect(() => {
    return () => {
      if (matrixTimeoutRef.current) {
        clearTimeout(matrixTimeoutRef.current);
      }
    };
  }, []);

  const playTone = (tone: "hover" | "open" | "success") => {
    if (!soundEnabled || typeof window === "undefined") {
      return;
    }

    const context = audioContextRef.current ?? new window.AudioContext();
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

  const triggerMatrix = () => {
    setMatrixMode(true);
    playTone("open");

    if (matrixTimeoutRef.current) {
      clearTimeout(matrixTimeoutRef.current);
    }

    matrixTimeoutRef.current = setTimeout(() => {
      setMatrixMode(false);
    }, 10000);
  };

  const toggleTheme = () => {
    document.documentElement.style.setProperty("--flash-x", `${cursorPosition.x}px`);
    document.documentElement.style.setProperty("--flash-y", `${cursorPosition.y}px`);
    setTheme((current) => (current === "dark" ? "light" : "dark"));
    setThemeFlash(true);
    playTone("open");
  };

  const scrollLineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scrollLineOpacity = useTransform(scrollYProgress, [0, 0.02, 0.08, 0.92, 1], [0, 0.4, 1, 1, 0.3]);

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Tarun_Akkatangerhal.pdf";
    link.download = "Tarun_Akkatangerhal.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    playTone("success");
  };

  return (
    <main
      className={clsx(
        "relative min-h-screen overflow-x-hidden",
        crtMode && "crt-mode",
        matrixMode && "matrix-mode",
        themeFlash && "theme-flash"
      )}
    >
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-void focus:shadow-lg"
        href="#about"
      >
        Skip to content
      </a>

      <Suspense fallback={null}>
        <BackgroundScene
          matrixMode={matrixMode}
          reducedMotion={shouldReduceMotion}
          theme={theme}
        />
      </Suspense>

      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-accent via-secondary to-warning"
        style={{ scaleX: progressScale }}
      />

      {/* ── Scroll floating tether line ── */}
      <motion.div
        aria-hidden="true"
        className="scroll-tether-line"
        style={{
          height: scrollLineHeight,
          opacity: shouldReduceMotion ? 0 : scrollLineOpacity,
        }}
      >
        <div className="scroll-tether-glow" />
        <div className="scroll-tether-dot" />
      </motion.div>

      <BootScreen
        onDone={handleBootDone}
        shouldReduceMotion={shouldReduceMotion}
        visible={bootVisible}
      />

      <CustomCursor
        hasFinePointer={hasFinePointer}
        shouldReduceMotion={shouldReduceMotion}
      />

      <MobileNav
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        sectionLinks={sectionLinks}
      />

      <header className="fixed inset-x-0 top-0 z-40">
        <div className="section-shell pt-4">
          <div className="glass-panel panel-outline signal-panel px-3 py-3 sm:px-4">
            <div className="relative z-[1] flex items-center justify-between gap-4">
              <a className="min-w-0" data-cursor="Top" href="#hero">
                <p className="headline truncate text-sm font-semibold uppercase tracking-[0.24em] text-text sm:tracking-[0.32em]">
                  Tarun Akkatangerhal
                </p>
                <p className="mt-1 hidden text-xs text-dim sm:block">
                  AI Engineer | Bengaluru, Karnataka
                </p>
              </a>

              <nav className="hidden items-center gap-1 lg:flex">
                {sectionLinks.map((link) => (
                  <a
                    aria-current={activeSection === link.id ? "true" : undefined}
                    className={clsx(
                      "focus-ring rounded-md px-3 py-2 text-sm transition",
                      activeSection === link.id
                        ? "bg-accent/12 text-accent"
                        : "text-dim hover:bg-accent/5 hover:text-text"
                    )}
                    data-cursor={link.label}
                    href={`#${link.id}`}
                    key={link.id}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  aria-label="Toggle sound"
                  className={clsx(
                    "focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border text-sm transition",
                    soundEnabled
                      ? "border-accent/40 bg-accent/12 text-accent shadow-orb"
                      : "themed-btn text-dim hover:text-text"
                  )}
                  data-cursor="Sound"
                  onClick={() => {
                    setSoundEnabled((current) => !current);
                    playTone("hover");
                  }}
                  title="Sound"
                  type="button"
                >
                  <AudioLines className="h-4 w-4" />
                </button>

                <button
                  aria-label="Toggle theme"
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md themed-btn text-dim transition hover:text-text"
                  data-cursor="Theme"
                  onClick={toggleTheme}
                  title="Theme"
                  type="button"
                >
                  <motion.div
                    animate={{
                      rotateY: theme === "dark" ? 0 : 180,
                      rotateX: theme === "dark" ? 0 : 180
                    }}
                    className="flex h-5 w-5 items-center justify-center"
                    transition={{ duration: 0.55, ease: "easeInOut" }}
                  >
                    {themeIcon}
                  </motion.div>
                </button>

                <button
                  aria-label="Open terminal"
                  className="focus-ring hidden h-11 w-11 items-center justify-center rounded-md themed-btn text-dim transition hover:text-text lg:inline-flex"
                  data-cursor="Terminal"
                  onClick={() => {
                    setTerminalOpen((current) => !current);
                    playTone("open");
                  }}
                  title="Terminal"
                  type="button"
                >
                  <TerminalSquare className="h-4 w-4" />
                </button>

                <button
                  aria-label="Open menu"
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md themed-btn text-dim transition hover:text-text lg:hidden"
                  data-cursor="Menu"
                  onClick={() => setMobileMenuOpen(true)}
                  title="Menu"
                  type="button"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section-shell flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32" id="hero">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)]">
          <div>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              transition={{ duration: 0.7 }}
            >
              <div className="section-label">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Welcome to the signal floor
              </div>
            </motion.div>

            <div className="mt-7">
              <h1 className="headline max-w-3xl break-words text-5xl font-semibold leading-[0.96] text-text sm:text-7xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
                Tarun
                <span className="block text-gradient">Akkatangerhal</span>
              </h1>

              <p className="mono mt-6 flex min-h-[2rem] items-center text-xs uppercase tracking-[0.28em] text-accent sm:text-sm">
                &gt; {roleLabel}
                <span className="ml-2 inline-block h-4 w-2 animate-blink rounded-sm bg-accent/80 align-middle" />
              </p>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-dim">
                I build practical AI systems where models, APIs, databases, and interfaces
                move as one experience. This page is shaped like a control room for that work.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="focus-ring inline-flex items-center gap-3 rounded-md border border-accent/45 bg-accent/12 px-5 py-3 text-sm font-medium text-accent shadow-orb transition hover:-translate-y-0.5"
                data-cursor="Builds"
                href="#projects"
                onMouseEnter={() => playTone("hover")}
              >
                Enter the builds
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                className="focus-ring inline-flex items-center gap-3 rounded-md themed-btn px-5 py-3 text-sm font-medium text-text transition"
                data-cursor="Resume"
                onClick={downloadResume}
                type="button"
              >
                Download resume
                <Download className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {heroMetrics.map((metric) => (
                <div className="signal-row min-w-0 p-3 sm:p-4" key={metric.label}>
                  <p className="headline text-2xl font-semibold text-text sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 break-words text-xs font-medium leading-4 text-accent sm:text-sm">
                    {metric.label}
                  </p>
                  <p className="mt-2 hidden text-xs leading-5 text-dim sm:block">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <motion.aside
            className="glass-panel panel-outline signal-panel p-5 sm:p-6"
            data-cursor="Identity"
            onMouseLeave={() => {
              heroTiltX.set(0);
              heroTiltY.set(0);
            }}
            onMouseMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              heroTiltX.set(event.clientX - (bounds.left + bounds.width / 2));
              heroTiltY.set(event.clientY - (bounds.top + bounds.height / 2));
            }}
            style={{
              rotateX: shouldReduceMotion ? 0 : heroRotateX,
              rotateY: shouldReduceMotion ? 0 : heroRotateY,
              transformPerspective: 1400
            }}
          >
            <div className="relative z-[1] grid gap-4">
              <div className="grid items-center gap-5 sm:grid-cols-[minmax(220px,0.92fr)_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(220px,0.92fr)_minmax(0,1fr)]">
                <ProfilePhoto />

                <div>
                  <p className="mono text-xs uppercase tracking-[0.32em] text-accent/80">
                    Live Identity
                  </p>
                  <h2 className="headline mt-4 text-2xl font-semibold leading-tight text-text sm:text-3xl lg:text-2xl xl:text-3xl">
                    Model-backed software, built with product intent.
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-dim">
                    Samsung PRISM intern. Hackathon champion. CSE student focused on
                    ML, computer vision, backend systems, and full-stack delivery.
                  </p>
                </div>
              </div>

              <div className="hidden grid-cols-2 gap-2.5 sm:grid">
                {identityBars.map((bar) => (
                  <div className="signal-row p-3" key={bar.label}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-text">{bar.label}</p>
                        <p className="mt-1 hidden text-xs leading-5 text-dim 2xl:block">
                          {bar.detail}
                        </p>
                      </div>
                      <span className="mono text-sm text-accent">{bar.value}%</span>
                    </div>
                    <div className="bar-track mt-2">
                      <motion.div
                        animate={{ width: `${bar.value}%` }}
                        className="bar-fill"
                        initial={{ width: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.aside>
        </div>
      </section>

      <section className="section-gap section-shell" id="about">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionHeading
            description="The work is less about a collection of projects and more about a habit: turn intelligence into interfaces people can trust and use."
            eyebrow="Operating Thesis"
            label="Signal / Philosophy"
            title="The best AI demos feel like systems, not screenshots."
          />

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              {philosophyCards.map((card, index) => (
                <motion.div
                  className="glass-panel panel-outline signal-panel p-5"
                  data-cursor={card.title}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  key={card.title}
                  transition={{ delay: shouldReduceMotion ? 0 : index * 0.06 }}
                  viewport={{ amount: 0.3, once: true }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="relative z-[1]">
                    <div className="inline-flex rounded-md border border-accent/30 bg-accent/10 p-3 text-accent">
                      <card.icon className="h-5 w-5" />
                    </div>
                    <h3 className="headline mt-6 text-xl font-semibold text-text">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-dim">{card.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="glass-panel panel-outline signal-panel p-5">
              <div className="relative z-[1] grid gap-3 md:grid-cols-2">
                {capabilityStrips.map((item) => (
                  <div className="signal-row flex gap-4 p-4" key={item.label}>
                    <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-secondary/30 bg-secondary/10 text-secondary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-text">{item.label}</p>
                      <p className="mt-2 text-sm leading-6 text-dim">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsSection
        playTone={playTone}
        shouldReduceMotion={shouldReduceMotion}
      />

      <section className="section-gap section-shell" id="projects">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="Each build is framed like a mission dossier: what it does, why it matters, and which tools drive it."
            eyebrow="Immersive Build Deck"
            label="Builds / Experiments"
            title="NLP, retail vision, and ML practice with product intent."
          />
          <div className="signal-row flex max-w-sm items-center gap-3 p-4 text-sm leading-6 text-dim">
            <ScanLine className="h-5 w-5 shrink-0 text-accent" />
            Project details open in-place so the page keeps its momentum.
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projectCards.map((project) => (
            <ProjectTile
              key={project.id}
              onOpen={() => {
                setActiveProject(project);
                playTone("open");
              }}
              project={project}
              reducedMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </section>

      <section className="section-gap section-shell" id="journey">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionHeading
            description="A compact trace of internship work, training, education, and builder momentum."
            eyebrow="Timeline Trace"
            label="Trace / Journey"
            title="From CSE foundations to applied AI engineering."
          />

          <div className="glass-panel panel-outline signal-panel p-5 sm:p-6">
            <div className="relative z-[1] grid gap-4">
              {journeyMoments.map((moment, index) => (
                <motion.div
                  className="signal-row grid gap-4 p-5 sm:grid-cols-[150px_1fr]"
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
                  key={moment.title}
                  transition={{ delay: shouldReduceMotion ? 0 : index * 0.06 }}
                  viewport={{ amount: 0.2, once: true }}
                  whileInView={{ opacity: 1, x: 0 }}
                >
                  <div>
                    <p className="mono text-xs uppercase tracking-[0.26em] text-accent/80">
                      {moment.year}
                    </p>
                    <p className="mt-3 inline-flex rounded-md border border-secondary/30 bg-secondary/10 px-2.5 py-1 text-xs text-secondary">
                      {moment.signal}
                    </p>
                  </div>
                  <div>
                    <h3 className="headline text-2xl font-semibold text-text">{moment.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-dim">{moment.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pb-8">
        <div className="glass-panel panel-outline signal-panel p-5">
          <div className="relative z-[1] grid gap-4 md:grid-cols-3">
            {[
              { icon: Zap, label: "Extreme polish", text: "Motion, depth, and layout tuned for a memorable first pass." },
              { icon: BadgeCheck, label: "Real content", text: "Resume-aligned work now, dummy-friendly data later." },
              { icon: TerminalSquare, label: "Hidden layer", text: "Terminal and matrix modes remain for playful depth." }
            ].map((item) => (
              <div className="flex gap-4" key={item.label}>
                <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-text">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-dim">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        playTone={playTone}
        setLiveMessage={setLiveMessage}
      />

      <Footer />

      <Dock
        activeSection={activeSection}
        onToggleTerminal={() => {
          setTerminalOpen((current) => !current);
          playTone("open");
        }}
        sectionLinks={sectionLinks}
        terminalOpen={terminalOpen}
      />

      <ProjectModal
        downloadResume={downloadResume}
        onClose={() => setActiveProject(null)}
        project={activeProject}
      />

      <TerminalOverlay
        downloadResume={downloadResume}
        onClose={() => setTerminalOpen(false)}
        open={terminalOpen}
        theme={theme}
        triggerMatrix={triggerMatrix}
      />

      <div aria-live="polite" className="sr-only">
        {liveMessage}
      </div>
    </main>
  );
}
