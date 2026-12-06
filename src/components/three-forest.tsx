import { useEffect, useRef } from "react";

type Body = { x: number; y: number; vx: number; vy: number };

const W = Math.sqrt(1.25);

function exact(t: number): Body[] {
  const c = Math.cos(W * t);
  const s = Math.sin(W * t);
  return [
    { x: c, y: s, vx: -W * s, vy: W * c },
    { x: -c, y: -s, vx: W * s, vy: -W * c },
    { x: 0, y: 0, vx: 0, vy: 0 },
  ];
}

function accelerate(bodies: Body[]) {
  const a = bodies.map(() => ({ ax: 0, ay: 0 }));
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      const dx = bodies[j].x - bodies[i].x;
      const dy = bodies[j].y - bodies[i].y;
      const r2 = dx * dx + dy * dy + 1e-6;
      const pull = 1 / (r2 * Math.sqrt(r2));
      a[i].ax += dx * pull;
      a[i].ay += dy * pull;
      a[j].ax -= dx * pull;
      a[j].ay -= dy * pull;
    }
  }
  return a;
}

function step(bodies: Body[], dt: number) {
  const before = accelerate(bodies);
  for (let i = 0; i < 3; i++) {
    bodies[i].vx += before[i].ax * dt * 0.5;
    bodies[i].vy += before[i].ay * dt * 0.5;
    bodies[i].x += bodies[i].vx * dt;
    bodies[i].y += bodies[i].vy * dt;
  }
  const after = accelerate(bodies);
  for (let i = 0; i < 3; i++) {
    bodies[i].vx += after[i].ax * dt * 0.5;
    bodies[i].vy += after[i].ay * dt * 0.5;
  }
}

const COLORS = ["#f2e2c4", "#9eb6d4", "#7ec8ff"];

export function ThreeForest({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let running = true;
    let frame = 0;
    let t = 0;
    let live = false;
    let bodies = exact(0);
    const trails: { x: number; y: number }[][] = [[], [], []];
    let drag = -1;
    let lastMove = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const pw = Math.max(1, Math.floor(w * dpr));
      const ph = Math.max(1, Math.floor(h * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      const scale = Math.min(w, h) * 0.28;
      return { w, h, dpr, scale, cx: w / 2, cy: h / 2 };
    };

    const toScreen = (x: number, y: number, box: ReturnType<typeof layout>) => ({
      x: box.cx + x * box.scale,
      y: box.cy - y * box.scale,
    });

    const fromScreen = (px: number, py: number, box: ReturnType<typeof layout>) => ({
      x: (px - box.cx) / box.scale,
      y: -(py - box.cy) / box.scale,
    });

    const paint = (now: number) => {
      if (!running) return;
      const box = layout();
      if (box.w > 0 && box.h > 0) {
        ctx.setTransform(box.dpr, 0, 0, box.dpr, 0, 0);
        ctx.fillStyle = "#09061a";
        ctx.fillRect(0, 0, box.w, box.h);
        if (!live && !reduced) t = now / 1000;
        if (!live) bodies = exact(t);
        else if (drag < 0 && !reduced) {
          for (let n = 0; n < 4; n++) step(bodies, 0.004);
          if (bodies.some((b) => Math.hypot(b.x, b.y) > 4.2)) {
            live = false;
            t = 0;
            trails[0] = [];
            trails[1] = [];
            trails[2] = [];
            bodies = exact(0);
          }
        }
        for (let i = 0; i < 3; i++) {
          const trail = trails[i];
          trail.push({ x: bodies[i].x, y: bodies[i].y });
          if (trail.length > 90) trail.shift();
          ctx.beginPath();
          for (let p = 0; p < trail.length; p++) {
            const s = toScreen(trail[p].x, trail[p].y, box);
            if (p === 0) ctx.moveTo(s.x, s.y);
            else ctx.lineTo(s.x, s.y);
          }
          ctx.strokeStyle = COLORS[i];
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = i === 2 ? 1.6 : 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
          const s = toScreen(bodies[i].x, bodies[i].y, box);
          ctx.fillStyle = COLORS[i];
          ctx.beginPath();
          ctx.arc(s.x, s.y, i === 2 ? 9 : 6, 0, Math.PI * 2);
          ctx.fill();
          if (i === 2 && !live) {
            ctx.strokeStyle = "rgba(126, 200, 255, 0.85)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 16, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      frame = requestAnimationFrame(paint);
    };

    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onDown = (event: PointerEvent) => {
      const box = layout();
      const p = point(event);
      const mid = toScreen(bodies[2].x, bodies[2].y, box);
      if (Math.hypot(p.x - mid.x, p.y - mid.y) > 36) return;
      drag = 2;
      lastMove = performance.now();
      if (!live) {
        live = true;
        bodies = exact(t);
      }
      canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (drag < 0) return;
      const box = layout();
      const p = point(event);
      const world = fromScreen(p.x, p.y, box);
      const dt = Math.max(0.016, (performance.now() - lastMove) / 1000);
      bodies[2].vx = (world.x - bodies[2].x) / dt;
      bodies[2].vy = (world.y - bodies[2].y) / dt;
      bodies[2].x = world.x;
      bodies[2].y = world.y;
      lastMove = performance.now();
    };
    const onUp = () => {
      drag = -1;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    frame = requestAnimationFrame(paint);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-label="Три тела. Сдвиньте среднюю." />;
}
