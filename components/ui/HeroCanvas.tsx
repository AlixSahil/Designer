"use client";

import { useEffect, useRef } from "react";

/**
 * Generative hero backdrop: a field of horizontal "signal" lines that ripple
 * like an audio waveform and bend around the pointer. Pauses off-screen and
 * renders a single still frame for reduced motion.
 */
export function HeroCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true, t = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      const rows = Math.max(18, Math.round(h / 22));
      const gap = h / rows;
      const step = w < 700 ? 14 : 10;
      for (let r = 0; r <= rows; r++) {
        const y0 = r * gap;
        const accent = r % 9 === 4;
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const nx = x / w;
          const env = Math.sin(nx * Math.PI) ** 2; // calm edges
          const wave =
            Math.sin(nx * 9 + t * 0.9 + r * 0.35) * 6 +
            Math.sin(nx * 23 - t * 1.6 + r * 0.8) * 3 * env +
            Math.sin(nx * 3 + t * 0.4) * 10 * env;
          const dx = x - mouse.x, dy = y0 - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const pull = Math.max(0, 1 - d / 220);
          const y = y0 + wave * (0.4 + env) - pull * pull * 38 * Math.sign(dy || 1);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent ? "rgba(198,255,61,0.45)" : `rgba(245,245,245,${0.05 + (r % 3) * 0.025})`;
        ctx.lineWidth = accent ? 1.2 : 1;
        ctx.stroke();
      }
      t += 0.016;
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    if (reduce) draw();
    else {
      window.addEventListener("pointermove", onMove, { passive: true });
      loop();
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
}
