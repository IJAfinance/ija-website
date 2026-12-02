import { useEffect, useRef } from 'react';

const NUM_THREADS = 60;
const HOVER_THRESHOLD = 14;
const FADE_SPEED = 0.1;

/**
 * Symmetric hero canvas: each thread is a closed loop (circle) tangent to the
 * center, arranged HORIZONTALLY (loops on the left and right of center).
 * Packets slide in a single direction. Hovering a thread fades only that
 * thread smoothly to 0.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const getTheme = () =>
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

    const speeds: number[] = [];
    const shifts: number[] = [];
    for (let i = 0; i < NUM_THREADS; i++) {
      shifts.push(Math.random());
      speeds.push(0.5 + 0.5 * Math.random());
    }

    const amps = new Array<number>(NUM_THREADS);
    const radii = new Array<number>(NUM_THREADS);
    const hoverAmt = new Array<number>(NUM_THREADS).fill(1);
    let mouse: { x: number; y: number } | null = null;

    let raf = 0;
    let frameCount = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouse = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height ? { x, y } : null;
    };
    window.addEventListener('mousemove', onMouseMove);

    const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
    const map = (x: number, a: number, b: number, c: number, d: number) =>
      c + ((x - a) / (b - a)) * (d - c);

    const drawThread = (
      amp: number,
      r: number,
      minR: number,
      maxAmp: number,
      color: string,
      fade: number
    ) => {
      if (r < minR) return;
      const opacity = clamp(map(r, minR, maxAmp, 0, 150), 0, 60) * fade;
      if (opacity < 0.5) return;
      ctx.strokeStyle = `rgba(${color}, ${opacity / 255})`;
      const segs = 400;
      const step = (Math.PI * 2) / segs;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = step * i;
        const x = amp + r * Math.cos(a);
        const y = r * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    };

    const drawPacket = (
      amp: number,
      r: number,
      pos: number,
      minR: number,
      maxAmp: number,
      color: string,
      fade: number
    ) => {
      if (r < minR) return;
      const base = clamp(map(r, minR, maxAmp, 0, 200), 0, 220) * fade;
      if (base < 1) return;
      const TAU = Math.PI * 2;
      const center = pos * TAU;
      const halfSpan = 0.06;
      const segs = 16;
      for (let j = 0; j < segs; j++) {
        const t = j / (segs - 1) - 0.5;
        const a0 = center + (t - 0.5 / (segs - 1)) * 2 * halfSpan;
        const a1 = center + (t + 0.5 / (segs - 1)) * 2 * halfSpan;
        const x1 = amp + r * Math.cos(a0);
        const y1 = r * Math.sin(a0);
        const x2 = amp + r * Math.cos(a1);
        const y2 = r * Math.sin(a1);
        const dist = Math.abs(t);
        const alpha = Math.max(0, map(dist, 0, 0.5, Math.min(3 * base, 255), 0)) / 255;
        if (alpha <= 0.003) continue;
        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    };

    const render = () => {
      const light = getTheme() !== 'dark';
      const color = light ? '10, 10, 10' : '255, 255, 255';
      ctx.clearRect(0, 0, width, height);
      ctx.save();

      const mobile = width < 768;
      ctx.translate(width * 0.5, height / 2);
      ctx.rotate(Math.PI / 2);   // rotate 90° (radians)
      ctx.lineWidth = mobile && light ? 1.25 : 1;

      const c = Math.min(height, 0.2 * width);
      const minR = 0.1 * c;
      const maxAmp = 8 * c;
      const h = frameCount / 600;

      for (let i = 0; i < NUM_THREADS; i++) {
        let phase = map(i, 0, NUM_THREADS, 0, Math.PI) + 0.0008 * frameCount;
        phase %= Math.PI;
        const amp = clamp((Math.tan(phase) * c) / 2, -maxAmp, maxAmp);
        amps[i] = amp;
        radii[i] = Math.min(Math.abs(amp), maxAmp);
      }

      let hovered = -1;
      if (mouse) {
        const mx = mouse.x - width * 0.5;
        const my = mouse.y - height / 2;
        let best = Infinity;
        for (let i = 0; i < NUM_THREADS; i++) {
          if (radii[i] < minR) continue;
          const d = Math.abs(Math.hypot(mx - amps[i], my) - radii[i]);
          if (d < HOVER_THRESHOLD && d < best) {
            best = d;
            hovered = i;
          }
        }
      }

      for (let i = 0; i < NUM_THREADS; i++) {
        const target = i === hovered ? 0 : 1;
        hoverAmt[i] += (target - hoverAmt[i]) * FADE_SPEED;
      }

      for (let i = 0; i < NUM_THREADS; i++) {
        const r = radii[i];
        if (r < minR) continue;
        const fade = hoverAmt[i];
        drawThread(amps[i], r, minR, maxAmp, color, fade);
        const g = h * speeds[i] + shifts[i];
        drawPacket(amps[i], r, g % 1, minR, maxAmp, color, fade);
        drawPacket(amps[i], r, (g + 0.5) % 1, minR, maxAmp, color, fade);
      }

      ctx.restore();
    };

    const loop = () => {
      render();
      frameCount++;
      raf = requestAnimationFrame(loop);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render();
    } else {
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
