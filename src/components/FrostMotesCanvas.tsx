"use client";

import { useEffect, useRef } from "react";
import type { AmbientCanvasTheme } from "@/config/types";

export function FrostMotesCanvas({ accentHex, theme = "frost" }: { accentHex: string; theme?: AmbientCanvasTheme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cfgRef = useRef({ accentHex, theme });

  useEffect(() => {
    cfgRef.current = { accentHex, theme };
  }, [accentHex, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, rafId = 0, inView = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes = Array.from({ length: 40 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + (i % 4) * 0.48,
      vy: 0.14 + Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.18,
      alpha: 0.12 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const { theme: t, accentHex: accent } = cfgRef.current;

      if (t === "acoustic") {
        const cx = width * 0.5, cy = height * 0.44, maxR = Math.min(width, height) * 0.52;
        ctx.lineWidth = 1;
        for (let r = 0; r < 4; r++) {
          const p = reduced ? (r + 0.35) / 4 : (time * 0.00018 + r / 4) % 1;
          ctx.strokeStyle = r % 2 === 0 ? accent : "#DCE6F2";
          ctx.globalAlpha = (1 - p) * 0.16;
          ctx.beginPath();
          ctx.arc(cx, cy, 64 + p * maxR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      const count = t === "steam" ? 30 : t === "acoustic" ? 20 : 40;
      for (let i = 0; i < count; i++) {
        const m = motes[i];
        if (!reduced) {
          m.y -= t === "steam" ? m.vy * 1.45 : m.vy;
          m.x += t === "steam" ? Math.sin(time * 0.0009 + m.phase) * 0.42 : m.vx + Math.sin(time * 0.0005 + m.phase) * 0.08;
          if (m.y < -20) {
            m.y = height + 16;
            m.x = t === "steam" ? width * (0.28 + Math.random() * 0.44) : Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          else if (m.x > width + 12) m.x = -12;
        }
        ctx.beginPath();
        if (t === "steam") {
          const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 16);
          grad.addColorStop(0, accent);
          grad.addColorStop(1, "transparent");
          ctx.globalAlpha = m.alpha * 0.18;
          ctx.fillStyle = grad;
          ctx.arc(m.x, m.y, m.r * 16, 0, Math.PI * 2);
        } else {
          ctx.globalAlpha = m.alpha;
          ctx.fillStyle = i % 5 === 0 ? accent : "#E8EEF7";
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (inView) drawFrame(time);
      if (!reduced) rafId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0 });
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    drawFrame(0);
    if (!reduced) rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
