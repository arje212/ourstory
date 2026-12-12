import { useEffect, useRef } from "react";

const DEFAULT_COLORS = ["#E4C58A", "#F2D6D0", "#E9BFC5", "#FFFDFC", "#D9A9A2"];

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Parametric heart, scaled down to a usable radius
function heartPoint(t, scale) {
  const x = Math.pow(Math.sin(t), 3) * 16;
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  return { x: (x * scale) / 16, y: (y * scale) / 16 };
}

/**
 * Canvas fireworks with real particle physics.
 * variant: "burst" (one celebration) | "ambient" (small, subtle) | "finale" (endless)
 */
export default function FireworksCanvas({
  variant = "burst",
  runKey = 0,
  className = "",
  onComplete,
}) {
  const canvasRef = useRef(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      completeRef.current?.();
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = DEFAULT_COLORS;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 1;
    let height = 1;
    let raf = 0;
    let stopped = false;
    const particles = [];
    const rockets = [];
    const timers = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const burst = (x, y, opts = {}) => {
      const count = opts.count ?? Math.round(rand(46, 76));
      const power = opts.power ?? rand(2.4, 5.4);
      const base = opts.color ?? pick(colors);
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = power * rand(0.22, 1);
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          mode: "physics",
          life: 1,
          decay: rand(0.008, 0.018),
          color: Math.random() > 0.72 ? pick(colors) : base,
          size: rand(0.8, 1.9),
          gravity: 0.035,
        });
      }
    };

    const heartBurst = (x, y, opts = {}) => {
      const count = opts.count ?? 70;
      const scale = opts.scale ?? rand(2.3, 3.3);
      const base = opts.color ?? "#E9BFC5";
      for (let i = 0; i < count; i += 1) {
        const t = (i / count) * Math.PI * 2;
        const point = heartPoint(t, scale);
        particles.push({
          x,
          y,
          px: x,
          py: y,
          tx: x + point.x,
          ty: y + point.y,
          vx: 0,
          vy: 0,
          mode: "target",
          ease: rand(0.06, 0.1),
          life: 1,
          decay: rand(0.005, 0.01),
          color: Math.random() > 0.55 ? pick(colors) : base,
          size: rand(1.1, 2.1),
          gravity: 0,
        });
      }
    };

    const launch = (opts = {}) => {
      const x = opts.x ?? rand(width * 0.12, width * 0.88);
      const targetY = opts.targetY ?? rand(height * 0.1, height * 0.45);
      const gravity = 0.09;
      const distance = Math.max(80, height - targetY);
      const vy = -Math.sqrt(2 * gravity * distance) * rand(0.96, 1.03);
      rockets.push({
        x,
        y: height + 8,
        px: x,
        py: height + 8,
        vy,
        gravity,
        targetY,
        heart: Boolean(opts.heart),
      });
    };

    if (variant === "burst") {
      launch();
      timers.push(setTimeout(() => launch(), 260));
      timers.push(setTimeout(() => launch({ heart: true }), 760));
      timers.push(setTimeout(() => launch(), 1180));
      timers.push(setTimeout(() => launch({ heart: true }), 1750));
    } else if (variant === "ambient") {
      timers.push(
        setTimeout(() => launch({ x: width * 0.5, targetY: height * 0.38 }), 100),
      );
      timers.push(setTimeout(() => launch({ x: width * 0.34 }), 620));
    } else if (variant === "finale") {
      launch({ heart: true });
      let step = 0;
      const interval = setInterval(() => {
        if (stopped) return;
        const x = rand(width * 0.1, width * 0.9);
        launch({ x, heart: step % 4 === 1 });
        if (step % 2 === 0) launch();
        if (step % 5 === 3) {
          heartBurst(x, rand(height * 0.18, height * 0.42), {
            scale: rand(2.6, 3.8),
          });
        }
        step += 1;
      }, 620);
      timers.push(interval);
    }

    const frame = () => {
      if (stopped) return;
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";

        for (let i = rockets.length - 1; i >= 0; i -= 1) {
          const rocket = rockets[i];
          rocket.px = rocket.x;
          rocket.py = rocket.y;
          rocket.vy += rocket.gravity;
          rocket.y += rocket.vy;
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = "#E4C58A";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(rocket.px, rocket.py);
          ctx.lineTo(rocket.x, rocket.y);
          ctx.stroke();
          if (rocket.vy >= -0.8 || rocket.y <= rocket.targetY) {
            if (rocket.heart) heartBurst(rocket.x, rocket.y);
            else burst(rocket.x, rocket.y);
            rockets.splice(i, 1);
          }
        }

        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const p = particles[i];
          p.px = p.x;
          p.py = p.y;
          if (p.mode === "target") {
            p.x += (p.tx - p.x) * p.ease;
            p.y += (p.ty - p.y) * p.ease;
          } else {
            p.vx *= 0.985;
            p.vy = p.vy * 0.985 + p.gravity;
            p.x += p.vx;
            p.y += p.vy;
          }
          p.life -= p.decay;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, p.life) * 0.95;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    let doneTimer = null;
    if (variant !== "finale") {
      doneTimer = setTimeout(
        () => completeRef.current?.(),
        variant === "burst" ? 4200 : 2400,
      );
    }

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      timers.forEach((timer) => {
        clearTimeout(timer);
        clearInterval(timer);
      });
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [variant, runKey]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}