import React, { useEffect, useRef } from 'react';

interface MotionStageCanvasProps {
  accentColor: string;
  isPlaying: boolean;
  speed: number;
  chapterIndex: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  kind: 'dot' | 'streak';
}

export const MotionStageCanvas: React.FC<MotionStageCanvasProps> = ({
  accentColor,
  isPlaying,
  speed,
  chapterIndex,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = canvas.clientWidth || 800;
    let height = canvas.clientHeight || 450;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    updateSize();
    const resizeObs = new ResizeObserver(updateSize);
    resizeObs.observe(canvas);

    const particles: Particle[] = Array.from({ length: 30 }, (_, idx) => ({
      x: ((idx * 97) % Math.max(width, 300)),
      y: ((idx * 61) % Math.max(height, 240)),
      vx: ((idx % 5) + 1) * 0.3 * (idx % 2 === 0 ? 1 : -1),
      vy: ((idx % 3) - 1) * 0.2,
      radius: (idx % 2.5) + 1.4,
      alpha: 0.14 + (idx % 4) * 0.05,
      kind: idx % 4 === 0 ? 'streak' : 'dot',
    }));

    let phase = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural blueprint grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.lineWidth = 1;
      const gridSize = 44;
      for (let gx = 0; gx <= width; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy <= height; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Soft radial spotlight aura matching chapter color
      const cx = width > 640 ? width * 0.72 : width * 0.5;
      const cy = width > 640 ? height * 0.48 : height * 0.62;
      const maxR = Math.min(width, height) * 0.75;
      const grad = ctx.createRadialGradient(cx, cy, 16, cx, cy, Math.max(maxR, 140));
      grad.addColorStop(0, `${accentColor}2E`);
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Concentric subtle pulse ring
      const baseRing = Math.min(width, height) * 0.22;
      const pulseRadius = Math.max(40, baseRing + Math.sin(phase * 0.04) * 10 + (chapterIndex % 3) * 8);
      ctx.beginPath();
      ctx.arc(cx, cy, pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `${accentColor}26`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Particles & kinetic streaks
      particles.forEach((p) => {
        if (isPlaying && !prefersReducedMotion) {
          p.x += p.vx * speed;
          p.y += p.vy * speed;
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;
          if (p.y > height + 20) p.y = -20;
          if (p.y < -20) p.y = height + 20;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === 'streak') {
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 24, p.y + p.vy * 24);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#E2E8F0';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (isPlaying && !prefersReducedMotion) {
        phase += speed;
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      resizeObs.disconnect();
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [accentColor, isPlaying, speed, chapterIndex]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
