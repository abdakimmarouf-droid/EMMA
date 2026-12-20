import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import {
  type RosePetalParticle,
  createAmbientPetal,
  createBurstPetals,
  stepPetalParticle,
} from '../utils/birthdayLogic';

export interface RosePetalCanvasHandle {
  burst: (originX?: number, originY?: number, count?: number) => void;
}

interface GoldSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  phase: number;
}

interface RosePetalCanvasProps {
  intense?: boolean;
}

export const RosePetalCanvas = forwardRef<RosePetalCanvasHandle, RosePetalCanvasProps>(
  function RosePetalCanvas({ intense = false }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const petalsRef = useRef<RosePetalParticle[]>([]);
    const sparklesRef = useRef<GoldSparkle[]>([]);
    const nextIdRef = useRef(1);
    const intenseRef = useRef(intense);

    useEffect(() => {
      intenseRef.current = intense;
    }, [intense]);

    const spawnBurst = (originX?: number, originY?: number, count = 34) => {
      const width = window.innerWidth || 1280;
      const height = window.innerHeight || 800;
      const cx = originX ?? width / 2;
      const cy = originY ?? height * 0.45;
      const added = createBurstPetals(cx, cy, count, nextIdRef.current, Math.random);
      nextIdRef.current += count;
      petalsRef.current.push(...added);

      // Add warm champagne gold sparkles
      const sparkleCount = Math.min(26, Math.round(count * 0.7));
      for (let i = 0; i < sparkleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 55 + Math.random() * 195;
        sparklesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          size: 1.8 + Math.random() * 3.4,
          alpha: 0.9,
          life: 0,
          maxLife: 1.3 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      burst: spawnBurst,
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let width = window.innerWidth;
      let height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      const ambientCount = width < 640 ? 22 : 34;
      petalsRef.current = [];
      for (let i = 0; i < ambientCount; i++) {
        petalsRef.current.push(
          createAmbientPetal(nextIdRef.current++, width, height, Math.random, false),
        );
      }

      // Soft drifting ambient gold dust motes
      const ambientDust = Array.from({ length: width < 640 ? 14 : 24 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2,
        vy: -8 - Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
      }));

      const drawPetal = (p: RosePetalParticle) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const scaleX = 0.44 + Math.abs(Math.cos(p.tilt)) * 0.56;
        ctx.scale(scaleX, 1);
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

        const s = p.size;

        // Organic curved rose petal silhouette (fast solid velvet fill + delicate highlight)
        ctx.beginPath();
        ctx.moveTo(0, s * 0.85);
        ctx.bezierCurveTo(-s * 0.95, s * 0.45, -s * 0.98, -s * 0.65, -s * 0.2, -s * 0.85);
        ctx.quadraticCurveTo(0, -s * 0.62, s * 0.2, -s * 0.85);
        ctx.bezierCurveTo(s * 0.98, -s * 0.65, s * 0.95, s * 0.45, 0, s * 0.85);
        ctx.closePath();
        ctx.fillStyle = p.color;
        ctx.fill();

        // Subtle curved inner shading along lower edge for 3D silk petal depth
        ctx.beginPath();
        ctx.ellipse(s * 0.14, s * 0.2, s * 0.34, s * 0.5, -0.35, 0, Math.PI * 2);
        ctx.fillStyle = p.edgeColor;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity * 0.38));
        ctx.fill();

        // Delicate rim highlight
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity * 0.45));
        ctx.strokeStyle = '#FFF5F8';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        ctx.restore();
      };

      const drawStarSparkle = (x: number, y: number, r: number, alpha: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = '#D7A95A';
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          const next = angle + Math.PI / 4;
          if (i === 0) ctx.moveTo(Math.cos(angle) * r * 1.9, Math.sin(angle) * r * 1.9);
          else ctx.lineTo(Math.cos(angle) * r * 1.9, Math.sin(angle) * r * 1.9);
          ctx.lineTo(Math.cos(next) * r * 0.42, Math.sin(next) * r * 0.42);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const renderFrame = (dt: number, elapsed: number) => {
        ctx.clearRect(0, 0, width, height);

        // Ambient drifting champagne dust
        for (const mote of ambientDust) {
          if (!prefersReduced) {
            mote.y += mote.vy * dt;
            mote.x += Math.sin(elapsed * 0.6 + mote.phase) * 8 * dt;
            if (mote.y < -10) {
              mote.y = height + 10;
              mote.x = Math.random() * width;
            }
          }
          const twinkle = 0.25 + 0.45 * Math.abs(Math.sin(elapsed * 1.4 + mote.phase));
          ctx.save();
          ctx.globalAlpha = intenseRef.current ? twinkle * 1.15 : twinkle * 0.75;
          ctx.fillStyle = '#CFA156';
          ctx.beginPath();
          ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Petals
        const nextPetals: RosePetalParticle[] = [];
        for (const p of petalsRef.current) {
          if (prefersReduced) {
            drawPetal(p);
            nextPetals.push(p);
            continue;
          }
          const updated = stepPetalParticle(
            p,
            intenseRef.current && p.kind === 'ambient' ? dt * 1.15 : dt,
            width,
            height,
            Math.random,
          );
          if (updated) {
            drawPetal(updated);
            nextPetals.push(updated);
          }
        }
        // Cap bursts so rendering stays silky smooth on every device
        petalsRef.current = nextPetals.slice(-110);

        // Burst sparkles
        const nextSparkles: GoldSparkle[] = [];
        for (const sp of sparklesRef.current) {
          if (prefersReduced) continue;
          sp.life += dt;
          if (sp.life >= sp.maxLife) continue;
          const drag = Math.pow(0.24, dt);
          sp.vx *= drag;
          sp.vy = sp.vy * drag + 45 * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          const fade = 1 - sp.life / sp.maxLife;
          const pulse = 0.65 + 0.35 * Math.sin(sp.life * 9 + sp.phase);
          drawStarSparkle(sp.x, sp.y, sp.size, fade * pulse);
          nextSparkles.push(sp);
        }
        sparklesRef.current = nextSparkles;
      };

      if (prefersReduced) {
        renderFrame(0.016, 0);
        return () => window.removeEventListener('resize', resize);
      }

      let rafId = 0;
      let lastTime = performance.now();
      const startTime = lastTime;

      const loop = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderFrame(dt, (now - startTime) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };

      rafId = window.requestAnimationFrame(loop);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="rose-petal-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
      />
    );
  },
);
