import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  accent: boolean;
}

/**
 * Interactive 3D-projected neural network sphere on HTML5 Canvas.
 * Lightweight, zero external 3D bundle overhead, respects prefers-reduced-motion.
 */
export function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Generate Fibonacci sphere points for even distribution
    const count = 56;
    const points: Point3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        baseRadius: i % 7 === 0 ? 3.2 : 2.0,
        accent: i % 5 === 0,
      });
    }

    let angleY = 0.4;
    let angleX = 0.25;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let animationFrameId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 0.65;
      targetTiltX = -ny * 0.55;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    const renderFrame = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.34;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        angleY += 0.0032;
        angleX += (0.22 + targetTiltX - angleX) * 0.04;
      }

      const effectiveY = angleY + targetTiltY;
      const cosY = Math.cos(effectiveY);
      const sinY = Math.sin(effectiveY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Subtle outer orbital ring
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 1.18, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Core ambient glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, sphereRadius * 1.15);
      glow.addColorStop(0, 'rgba(99, 102, 241, 0.16)');
      glow.addColorStop(0.55, 'rgba(168, 85, 247, 0.06)');
      glow.addColorStop(1, 'rgba(8, 13, 27, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Project 3D coordinates to 2D
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * sphereRadius * perspective,
          sy: cy + y2 * sphereRadius * perspective,
          z: z2,
          scale: perspective,
          baseRadius: p.baseRadius,
          accent: p.accent,
        };
      });

      // Draw neural connections between nearby nodes
      const maxDist = sphereRadius * 0.72;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const depthAlpha = Math.max(0, ((a.z + b.z) * 0.5 + 1) * 0.5);
            const alpha = (1 - dist / maxDist) * (0.08 + depthAlpha * 0.24);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(168, 85, 247, ${alpha.toFixed(3)})`
                : `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front and draw nodes
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      const pulse = prefersReducedMotion ? 0 : Math.sin(time * 0.002) * 0.35;

      for (const node of sorted) {
        const depth = (node.z + 1) * 0.5;
        const alpha = 0.25 + depth * 0.75;
        const r = node.baseRadius * node.scale * (node.accent ? 1 + pulse * 0.2 : 1);

        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        if (node.accent) {
          ctx.fillStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(248, 250, 252, ${(alpha * 0.85).toFixed(3)})`;
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[420px]">
      <div className="pointer-events-none absolute inset-6 rounded-full border border-white/5 bg-[#0D1425]/40 backdrop-blur-[2px]" />
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D neural network visualization"
        role="img"
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
      />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#0D1425]/85 px-3 py-1 font-mono text-[11px] tracking-wider text-[#94A3B8]">
        NEURAL CORE // INTERACTIVE
      </div>
    </div>
  );
}
