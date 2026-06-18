"use client";

import { useCallback, useEffect, useRef } from "react";

type BackgroundSceneProps = {
  theme: "dark" | "light";
  matrixMode: boolean;
  reducedMotion: boolean;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  pulseOffset: number;
  layer: number;
};

function getColors(theme: "dark" | "light", matrixMode: boolean) {
  if (matrixMode) {
    return {
      particleMain: "140, 255, 184",
      particleAlt: "0, 255, 136",
      lineColor: "140, 255, 184",
      orbA: "rgba(0, 255, 136, 0.06)",
      orbB: "rgba(140, 255, 184, 0.04)",
      orbC: "rgba(0, 255, 100, 0.03)",
    };
  }

  if (theme === "light") {
    return {
      particleMain: "6, 91, 215",
      particleAlt: "15, 139, 92",
      lineColor: "6, 91, 215",
      orbA: "rgba(6, 91, 215, 0.05)",
      orbB: "rgba(15, 139, 92, 0.04)",
      orbC: "rgba(6, 91, 215, 0.025)",
    };
  }

  return {
    particleMain: "78, 248, 255",
    particleAlt: "184, 255, 91",
    lineColor: "78, 248, 255",
    orbA: "rgba(78, 248, 255, 0.05)",
    orbB: "rgba(184, 255, 91, 0.035)",
    orbC: "rgba(78, 248, 255, 0.025)",
  };
}

const PARTICLE_COUNT = 72;
const CONNECTION_DISTANCE = 140;
const MOUSE_RADIUS = 180;

export function BackgroundScene({
  theme,
  matrixMode,
  reducedMotion,
}: BackgroundSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const dimensionsRef = useRef({ w: 0, h: 0 });

  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const layer = Math.random() < 0.3 ? 0 : Math.random() < 0.6 ? 1 : 2;
      const speedMultiplier = layer === 0 ? 0.15 : layer === 1 ? 0.25 : 0.4;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speedMultiplier,
        vy: (Math.random() - 0.5) * speedMultiplier,
        radius: layer === 0 ? 1 + Math.random() : layer === 1 ? 1.5 + Math.random() * 1.5 : 2 + Math.random() * 2,
        opacity: layer === 0 ? 0.2 + Math.random() * 0.2 : layer === 1 ? 0.3 + Math.random() * 0.3 : 0.5 + Math.random() * 0.4,
        pulseOffset: Math.random() * Math.PI * 2,
        layer,
      });
    }

    particlesRef.current = particles;
  }, []);

  const drawFrame = useCallback(
    (ctx: CanvasRenderingContext2D, time: number) => {
      const { w, h } = dimensionsRef.current;
      const colors = getColors(theme, matrixMode);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      // ── Radial gradient orbs ──
      const orbRadius = Math.min(w, h) * 0.45;

      const orbA = ctx.createRadialGradient(
        w * 0.25,
        h * 0.3,
        0,
        w * 0.25,
        h * 0.3,
        orbRadius
      );
      orbA.addColorStop(0, colors.orbA);
      orbA.addColorStop(1, "transparent");
      ctx.fillStyle = orbA;
      ctx.fillRect(0, 0, w, h);

      const orbB = ctx.createRadialGradient(
        w * 0.75,
        h * 0.65,
        0,
        w * 0.75,
        h * 0.65,
        orbRadius * 0.8
      );
      orbB.addColorStop(0, colors.orbB);
      orbB.addColorStop(1, "transparent");
      ctx.fillStyle = orbB;
      ctx.fillRect(0, 0, w, h);

      // Slow-moving third orb
      const orbCx = w * 0.5 + Math.sin(time * 0.0002) * w * 0.12;
      const orbCy = h * 0.5 + Math.cos(time * 0.00015) * h * 0.1;
      const orbC = ctx.createRadialGradient(
        orbCx,
        orbCy,
        0,
        orbCx,
        orbCy,
        orbRadius * 0.6
      );
      orbC.addColorStop(0, colors.orbC);
      orbC.addColorStop(1, "transparent");
      ctx.fillStyle = orbC;
      ctx.fillRect(0, 0, w, h);

      // ── Update particle positions ──
      if (!reducedMotion) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          // Mouse repulsion
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            p.vx += (dx / dist) * force * 0.08;
            p.vy += (dy / dist) * force * 0.08;
          }

          // Dampen velocities
          const maxSpeed = p.layer === 0 ? 0.3 : p.layer === 1 ? 0.5 : 0.7;
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);

          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed;
            p.vy = (p.vy / speed) * maxSpeed;
          }

          // Wrap edges with padding
          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;
        }
      }

      // ── Connection lines ──
      ctx.lineWidth = 0.6;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.18;
            ctx.strokeStyle = `rgba(${colors.lineColor}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // ── Draw particles ──
      for (const p of particles) {
        const pulse = reducedMotion
          ? 1
          : 0.7 + Math.sin(time * 0.001 + p.pulseOffset) * 0.3;
        const finalOpacity = p.opacity * pulse;
        const color =
          p.layer === 2 ? colors.particleAlt : colors.particleMain;

        // Glow
        if (p.layer >= 1) {
          const glow = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius * 4
          );
          glow.addColorStop(
            0,
            `rgba(${color}, ${finalOpacity * 0.25})`
          );
          glow.addColorStop(1, `rgba(${color}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core dot
        ctx.fillStyle = `rgba(${color}, ${finalOpacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [theme, matrixMode, reducedMotion]
  );

  // ── Resize handler ──
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      dimensionsRef.current = { w, h };

      if (particlesRef.current.length === 0) {
        initParticles(w, h);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [initParticles]);

  // ── Mouse tracking ──
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ── Animation loop ──
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = (time: number) => {
      drawFrame(ctx, time);
      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [drawFrame]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ opacity: theme === "light" ? 0.55 : 1 }}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
      />
    </div>
  );
}
