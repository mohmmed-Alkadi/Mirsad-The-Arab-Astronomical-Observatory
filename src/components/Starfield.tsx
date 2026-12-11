import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  tw: number;
  ph: number;
  tint: string;
};

type Shooter = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TINTS = ["#f4ecdb", "#f4ecdb", "#f4ecdb", "#f4ecdb", "#cddcff", "#ffe0bb"];

/**
 * A drifting night sky: parallax star layers, soft nebula wash, occasional
 * meteor. Everything is drawn on a canvas inside an effect, so the server
 * render stays clean and the browser owns the animation.
 */
export function Starfield({
  className,
  density = 1,
  meteors = true,
}: {
  className?: string;
  density?: number;
  meteors?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = mulberry32(0x4d697361);

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let nextShooter = 1.5 + rand() * 5;
    let raf = 0;
    let t0 = performance.now();

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    function build() {
      const count = Math.min(520, Math.round(((w * h) / 4400) * density));
      stars = Array.from({ length: count }, () => {
        const heavy = rand();
        return {
          x: rand() * w,
          y: rand() * h,
          r: 0.28 + Math.pow(heavy, 3.4) * 2.1,
          a: 0.22 + rand() * 0.78,
          tw: 0.35 + rand() * 1.7,
          ph: rand() * Math.PI * 2,
          tint: TINTS[Math.floor(rand() * TINTS.length)] ?? "#f4ecdb",
        };
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduce) draw(0);
    }

    function nebula() {
      const blobs: [number, number, number, string][] = [
        [w * 0.24, h * 0.62, Math.max(w, h) * 0.42, "58, 84, 150"],
        [w * 0.76, h * 0.28, Math.max(w, h) * 0.38, "120, 92, 60"],
        [w * 0.52, h * 0.88, Math.max(w, h) * 0.34, "40, 60, 110"],
      ];
      for (const [x, y, r, rgb] of blobs) {
        const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${rgb}, 0.16)`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx!.fillStyle = g;
        ctx!.fillRect(0, 0, w, h);
      }
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      nebula();

      for (const s of stars) {
        const flicker = reduce ? 1 : 0.62 + 0.38 * Math.sin(t * s.tw + s.ph);
        const alpha = s.a * flicker;
        ctx!.globalAlpha = alpha;
        ctx!.fillStyle = s.tint;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fill();

        if (s.r > 1.35) {
          ctx!.globalAlpha = alpha * 0.22;
          ctx!.beginPath();
          ctx!.arc(s.x, s.y, s.r * 3.6, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.globalAlpha = alpha * 0.5;
          ctx!.fillRect(s.x - s.r * 4, s.y - 0.35, s.r * 8, 0.7);
          ctx!.fillRect(s.x - 0.35, s.y - s.r * 4, 0.7, s.r * 8);
        }
      }
      ctx!.globalAlpha = 1;

      if (shooter) {
        const tailX = shooter.x - shooter.vx * 9;
        const tailY = shooter.y - shooter.vy * 9;
        const g = ctx!.createLinearGradient(shooter.x, shooter.y, tailX, tailY);
        const fade = Math.sin((shooter.life / shooter.max) * Math.PI);
        g.addColorStop(0, `rgba(246, 236, 214, ${0.85 * fade})`);
        g.addColorStop(1, "rgba(246, 236, 214, 0)");
        ctx!.strokeStyle = g;
        ctx!.lineWidth = 1.4;
        ctx!.lineCap = "round";
        ctx!.beginPath();
        ctx!.moveTo(shooter.x, shooter.y);
        ctx!.lineTo(tailX, tailY);
        ctx!.stroke();
      }
    }

    function tick(now: number) {
      const t = (now - t0) / 1000;
      const dt = 1 / 60;

      if (meteors && !shooter) {
        nextShooter -= dt;
        if (nextShooter <= 0) {
          const fromLeft = rand() > 0.5;
          const speed = 5 + rand() * 5;
          shooter = {
            x: fromLeft ? -40 : w + 40,
            y: rand() * h * 0.55,
            vx: (fromLeft ? 1 : -1) * speed,
            vy: speed * (0.35 + rand() * 0.5),
            life: 0,
            max: 46 + rand() * 26,
          };
          nextShooter = 5 + rand() * 9;
        }
      }

      if (shooter) {
        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.life += 1;
        if (shooter.life > shooter.max || shooter.x < -120 || shooter.x > w + 120) {
          shooter = null;
        }
      }

      draw(t);
      raf = requestAnimationFrame(tick);
    }

    resize();
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [density, meteors]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
