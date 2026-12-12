import { useEffect, useRef } from "react";

const rand = (min, max) => min + Math.random() * (max - min);

/**
 * A quiet field of drifting, twinkling stars drawn on canvas.
 * Pauses while the tab is hidden and stays still for reduced motion.
 */
export default function Starfield({
  className = "",
  density = 0.00016,
  tint = "#FFFDFC",
  drift = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 1;
    let height = 1;
    let stars = [];
    let raf = 0;
    let frame = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.max(28, Math.floor(width * height * density)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.4, 1.5),
        a: rand(0.12, 0.75),
        speed: rand(0.002, 0.01),
        phase: Math.random() * Math.PI * 2,
        vy: rand(0.01, 0.09),
      }));
    };

    const draw = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        frame += 1;
        for (const star of stars) {
          const alpha = reduced
            ? star.a
            : star.a * (0.5 + 0.5 * Math.sin(frame * star.speed + star.phase));
          ctx.globalAlpha = Math.max(0.04, alpha);
          ctx.fillStyle = tint;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
          if (drift && !reduced) {
            star.y -= star.vy;
            if (star.y < -4) star.y = height + 4;
          }
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(draw);
    };

    build();
    raf = requestAnimationFrame(draw);
    const onResize = () => build();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density, tint, drift]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}