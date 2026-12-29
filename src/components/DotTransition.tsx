"use client";

import { useEffect, useRef } from "react";

const STEP = 26;
// At this radius neighbouring dots cover the gaps between them
const FULL = STEP * 0.72;

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** A strip between two sections where dots of the next colour grow until they become its background. */
export default function DotTransition({ from, to }: { from: string; to: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;

    const draw = () => {
      raf = 0;
      const { top, width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = from;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = to;
      ctx.beginPath();

      const rows = Math.ceil(height / STEP) + 1;
      const x0 = ((width % STEP) - STEP) / 2;
      for (let row = 0; row <= rows; row++) {
        const y = row * STEP;
        const t = y / height;
        // Rows grow as they rise up the screen. The push fades out at both ends,
        // so the strip always meets the sections in their own solid colours.
        const rise = still ? 0 : 0.5 - (top + y) / window.innerHeight;
        const push = 4 * t * (1 - t);
        for (let x = x0 + (row % 2 ? STEP / 2 : 0); x < width + STEP; x += STEP) {
          const wave = 0.17 * Math.sin((x / width) * 7 + top * 0.006) + 0.07 * Math.sin((x / width) * 17 - top * 0.009);
          const r = FULL * smooth((t + (rise + wave) * push - 0.06) / 0.84);
          if (r < 0.3) continue;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const queue = () => {
      if (visible && !raf) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      queue();
    }, { rootMargin: "100px" });
    io.observe(canvas);
    window.addEventListener("resize", queue);
    if (!still) window.addEventListener("scroll", queue, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", queue);
      window.removeEventListener("scroll", queue);
    };
  }, [from, to]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="relative z-20 block w-full h-[50vh] md:h-[65vh]"
      style={{ background: `linear-gradient(${from}, ${to})` }}
    />
  );
}
