import { useEffect, useRef } from 'react';

export type HudFocusPanel =
  | 'overview'
  | 'problem'
  | 'solution'
  | 'stack'
  | 'preview'
  | 'features'
  | 'contribution'
  | null;

interface NeuralCoreCanvasProps {
  activeFocusPanel: HudFocusPanel;
  compact?: boolean;
}

interface SphereNode {
  x: number;
  y: number;
  z: number;
  radius: number;
  sector: number;
  isPurple: boolean;
}

interface AmbientParticle {
  angle: number;
  distFactor: number;
  speed: number;
  size: number;
  isPurple: boolean;
}

const PANEL_TO_SECTOR: Record<Exclude<HudFocusPanel, null>, number> = {
  overview: 0,
  problem: 1,
  solution: 2,
  stack: 3,
  preview: 4,
  features: 5,
  contribution: 6,
};

/**
 * Interactive 3D-projected Neural Core centerpiece for the project HUD.
 * Responds to pointer movement and highlights neural sectors when HUD panels are hovered/focused.
 * Cleans up animation frames on unmount and respects prefers-reduced-motion.
 */
export function NeuralCoreCanvas({
  activeFocusPanel,
  compact = false,
}: NeuralCoreCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const focusPanelRef = useRef<HudFocusPanel>(activeFocusPanel);

  useEffect(() => {
    focusPanelRef.current = activeFocusPanel;
  }, [activeFocusPanel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const nodeCount = compact ? 38 : 64;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes: SphereNode[] = Array.from({ length: nodeCount }, (_, i) => {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * rAtY,
        y,
        z: Math.sin(theta) * rAtY,
        radius: i % 6 === 0 ? 3.1 : 1.9,
        sector: i % 7,
        isPurple: i % 3 === 0,
      };
    });

    const ambientParticles: AmbientParticle[] = Array.from(
      { length: compact ? 10 : 18 },
      (_, i) => ({
        angle: (Math.PI * 2 * i) / (compact ? 10 : 18),
        distFactor: 1.12 + (i % 4) * 0.08,
        speed: (i % 2 === 0 ? 1 : -1) * (0.00035 + (i % 3) * 0.00015),
        size: i % 3 === 0 ? 2 : 1.3,
        isPurple: i % 2 === 0,
      })
    );

    let rotY = 0.3;
    let rotX = 0.2;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let frameId = 0;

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
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 0.75;
      targetTiltX = -ny * 0.6;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    const render = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * (compact ? 0.34 : 0.35);

      ctx.clearRect(0, 0, w, h);

      const currentFocus = focusPanelRef.current;
      const activeSector = currentFocus ? PANEL_TO_SECTOR[currentFocus] : -1;

      if (!prefersReducedMotion) {
        rotY += currentFocus ? 0.0045 : 0.0028;
        rotX += (0.2 + targetTiltX - rotX) * 0.05;
      }

      const effY = rotY + targetTiltY;
      const cosY = Math.cos(effY);
      const sinY = Math.sin(effY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Dark translucent spherical core backdrop
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.25);
      coreGlow.addColorStop(0, currentFocus ? 'rgba(168, 85, 247, 0.24)' : 'rgba(99, 102, 241, 0.2)');
      coreGlow.addColorStop(0.55, 'rgba(13, 20, 37, 0.45)');
      coreGlow.addColorStop(1, 'rgba(8, 13, 27, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(prefersReducedMotion ? 0.2 : time * 0.00025);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.42, 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = currentFocus ? 'rgba(168, 85, 247, 0.32)' : 'rgba(99, 102, 241, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.08, radius * 0.36, -0.55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Project 3D nodes
      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          radius: n.radius,
          sector: n.sector,
          isPurple: n.isPurple,
        };
      });

      // Connecting lines
      const maxDist = radius * 0.68;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < maxDist) {
            const isHighlighted =
              activeSector !== -1 && (a.sector === activeSector || b.sector === activeSector);
            const depthAlpha = Math.max(0, ((a.z + b.z) * 0.5 + 1) * 0.5);
            const baseAlpha = (1 - dist / maxDist) * (0.09 + depthAlpha * 0.26);
            const alpha = isHighlighted ? Math.min(0.85, baseAlpha * 2.4) : baseAlpha;

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = isHighlighted
              ? `rgba(168, 85, 247, ${alpha.toFixed(3)})`
              : a.isPurple || b.isPurple
                ? `rgba(168, 85, 247, ${alpha.toFixed(3)})`
                : `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = isHighlighted ? 1.45 : 0.9;
            ctx.stroke();
          }
        }
      }

      // Gentle pulsing central node
      const centerPulse = prefersReducedMotion ? 1 : 1 + Math.sin(time * 0.003) * 0.18;
      ctx.beginPath();
      ctx.arc(cx, cy, (compact ? 4 : 5.5) * centerPulse, 0, Math.PI * 2);
      ctx.fillStyle = currentFocus ? 'rgba(168, 85, 247, 0.9)' : 'rgba(99, 102, 241, 0.85)';
      ctx.fill();

      // Draw sphere nodes back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const node of sorted) {
        const isHighlighted = activeSector !== -1 && node.sector === activeSector;
        const depth = (node.z + 1) * 0.5;
        const alpha = isHighlighted ? 0.95 : 0.26 + depth * 0.72;
        const r = node.radius * node.scale * (isHighlighted ? 1.35 : 1);

        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        if (isHighlighted) {
          ctx.fillStyle = `rgba(216, 180, 254, ${alpha.toFixed(3)})`;
        } else if (node.isPurple) {
          ctx.fillStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
        }
        ctx.fill();
      }

      // Small floating outer particles
      for (const p of ambientParticles) {
        const angle = prefersReducedMotion ? p.angle : p.angle + time * p.speed;
        const px = cx + Math.cos(angle) * radius * p.distFactor;
        const py = cy + Math.sin(angle) * radius * p.distFactor;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isPurple ? 'rgba(168, 85, 247, 0.5)' : 'rgba(56, 189, 248, 0.5)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [compact]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive Neural Core visualization"
      role="img"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
