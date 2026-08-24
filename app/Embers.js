"use client";

import { useEffect, useRef } from "react";

/* Warm embers drifting up through the courtyard.
 *
 * Deliberately ambient rather than beat-driven: anything that snaps in time
 * with the music reads as a strobe. These just live in the air, thickening a
 * little while a track plays and thinning out when it stops. */
export default function Embers({ active }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;

    // One pre-rendered glow, stamped per particle. Drawing a radial gradient
    // per ember per frame is what makes this kind of effect chug.
    const sprite = document.createElement("canvas");
    const S = 64;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext("2d");
    const grad = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, "rgba(255, 226, 170, 1)");
    grad.addColorStop(0.25, "rgba(255, 176, 88, 0.55)");
    grad.addColorStop(1, "rgba(255, 140, 50, 0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, S, S);

    let embers = [];

    const seed = (ember, fromBottom) => {
      ember.x = Math.random() * width;
      ember.y = fromBottom ? height + Math.random() * 60 : Math.random() * height;
      ember.size = 1.4 + Math.random() * 5.2;
      ember.rise = 7 + Math.random() * 17;          // px per second
      ember.sway = 8 + Math.random() * 22;
      ember.phase = Math.random() * Math.PI * 2;
      ember.freq = 0.15 + Math.random() * 0.35;
      ember.life = 0;
      ember.span = 9 + Math.random() * 12;          // seconds before fading out
      return ember;
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 16 : 30;
      embers = Array.from({ length: count }, () => seed({}, false));
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = performance.now();
    let warmth = 0;   // eases between resting and playing

    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const target = activeRef.current ? 1 : 0.35;
      warmth += (target - warmth) * (1 - Math.exp(-dt / 1.6));

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (const e of embers) {
        e.life += dt;
        e.y -= e.rise * dt * (0.6 + warmth * 0.7);
        const drift = Math.sin(e.life * e.freq + e.phase) * e.sway;

        // fade in from the floor, fade out as it rises and ages
        const age = e.life / e.span;
        const fade = age < 0.12 ? age / 0.12 : Math.max(0, 1 - (age - 0.12) / 0.88);
        const alpha = fade * (0.18 + warmth * 0.42);

        if (age >= 1 || e.y < -40) { seed(e, true); continue; }
        if (alpha <= 0.002) continue;

        const r = e.size * (2.6 + warmth * 0.5);
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, e.x + drift - r, e.y - r, r * 2, r * 2);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = window.requestAnimationFrame(frame);
    };
    const stop = () => {
      if (!raf) return;
      window.cancelAnimationFrame(raf);
      raf = 0;
    };

    // no point burning frames on a tab nobody is looking at
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="embers" aria-hidden="true" />;
}
