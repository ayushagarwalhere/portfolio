"use client";
import { useRef, useEffect, useCallback, MouseEvent } from "react";

export default function MagneticGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  const GAP = 40;
  const MIN_SIZE = 2;
  const MAX_SIZE = 22;
  const LIFT_AMOUNT = 3;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;

    ctx.fillStyle = "#0a0a09";
    ctx.fillRect(0, 0, W, H);

    const { x: mx, y: my } = mouseRef.current;
    const maxDist = Math.sqrt(W * W + H * H);
    const cursorActive = mx !== -9999;

    if (cursorActive) {
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 160);
      glow.addColorStop(0, "rgba(255,95,21,0.10)");
      glow.addColorStop(0.1, "rgba(255,95,21,0.04)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
    }

    const cols = Math.floor(W / GAP);
    const rows = Math.floor(H / GAP);
    const offsetX = (W - cols * GAP) / 2;
    const offsetY = (H - rows * GAP) / 2;

    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= cols; col++) {
        const cx = offsetX + col * GAP;
        const cy = offsetY + row * GAP;

        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let t = 0;
        if (cursorActive) {
          t = 1 - dist / maxDist;
          t = t*t;
        }

        const size = Math.max(MIN_SIZE, MIN_SIZE + (MAX_SIZE - MIN_SIZE) * (t-0.5));
        const half = size / 2;

        const localT = cursorActive
          ? Math.max(0, 1 - dist / (GAP * 3)) ** 2
          : 0;
        const liftY = localT * LIFT_AMOUNT;

        ctx.save();
        ctx.fillStyle = `rgba(237,233,224,${0.1 + 0.55 * localT})`;
        // Draw a perfectly square rect — size x size always
        ctx.fillRect(cx - half, cy - half - liftY, size, size);
        ctx.restore();
      }
    }

    if (visibleRef.current) animRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      if (mouseRef.current.x === -9999) {
        mouseRef.current = { x: rect.width, y: 0 };
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
      if (e.isIntersecting) animRef.current = requestAnimationFrame(draw);
      else if (animRef.current) cancelAnimationFrame(animRef.current);
    });
    io.observe(canvas);

    return () => {
      ro.disconnect();
      io.disconnect();
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [draw]);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, []);

  const handleMouseLeave = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    mouseRef.current = { x: canvas.width, y: 0 };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden
      className="block h-full w-full"
    />
  );
}