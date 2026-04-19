import { useEffect, useRef, type ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface HoleBackgroundProps extends ComponentProps<'div'> {
  strokeColor?: string;
  numberOfLines?: number;
  numberOfDiscs?: number;
  particleRGBColor?: [number, number, number];
}

interface Disc {
  x: number;
  y: number;
  w: number;
  h: number;
  p: number;
}

interface Particle {
  x: number;
  sx: number;
  dx: number;
  y: number;
  vy: number;
  p: number;
  r: number;
  c: string;
}

interface Clip {
  disc?: Disc;
  i?: string;
  path?: Path2D;
}

export const HoleBackground = ({
  strokeColor = '#737373',
  numberOfLines = 50,
  numberOfDiscs = 50,
  particleRGBColor = [255, 255, 255],
  className,
  children,
  ...props
}: HoleBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    discs: [] as Disc[],
    lines: [] as { x: number; y: number }[][],
    particles: [] as Particle[],
    clip: {} as Clip,
    startDisc: { x: 0, y: 0, w: 0, h: 0 },
    endDisc: { x: 0, y: 0, w: 0, h: 0 },
    rect: { width: 0, height: 0 },
    render: { width: 0, height: 0, dpi: 1 },
    particleArea: { sw: 0, ew: 0, h: 0, sx: 0, ex: 0 },
    linesCanvas: null as HTMLCanvasElement | null,
  });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tweenValue = (start: number, end: number, p: number, ease?: string) => {
      const delta = end - start;
      const easeFn = ease === 'inExpo' ? (x: number) => (x === 0 ? 0 : Math.pow(2, 10 * x - 10)) : (x: number) => x;
      return start + delta * easeFn(p);
    };

    const tweenDisc = (disc: Disc) => {
      const s = stateRef.current;
      disc.x = tweenValue(s.startDisc.x, s.endDisc.x, disc.p);
      disc.y = tweenValue(s.startDisc.y, s.endDisc.y, disc.p, 'inExpo');
      disc.w = tweenValue(s.startDisc.w, s.endDisc.w, disc.p);
      disc.h = tweenValue(s.startDisc.h, s.endDisc.h, disc.p);
    };

    const setSize = () => {
      const rect = container.getBoundingClientRect();
      stateRef.current.rect = { width: rect.width, height: rect.height };
      const dpi = window.devicePixelRatio || 1;
      stateRef.current.render = { width: rect.width, height: rect.height, dpi };
      canvas.width = rect.width * dpi;
      canvas.height = rect.height * dpi;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    const setDiscs = () => {
      const { width, height } = stateRef.current.rect;
      if (width <= 0 || height <= 0) return;
      const s = stateRef.current;
      s.discs = [];
      s.startDisc = { x: width * 0.5, y: height * 0.45, w: width * 0.75, h: height * 0.7 };
      s.endDisc = { x: width * 0.5, y: height * 0.5, w: 0, h: 0 };

      let prevBottom = height;
      s.clip = {};

      for (let i = 0; i < numberOfDiscs; i++) {
        const p = i / numberOfDiscs;
        const disc: Disc = { x: 0, y: 0, w: 0, h: 0, p };
        tweenDisc(disc);
        const bottom = disc.y + disc.h;
        if (bottom <= prevBottom) {
          s.clip = { disc: { ...disc }, i: String(i) };
        }
        prevBottom = bottom;
        s.discs.push(disc);
      }

      const cd = s.clip.disc;
      if (cd) {
        const path = new Path2D();
        path.ellipse(cd.x, cd.y, cd.w, cd.h, 0, 0, Math.PI * 2);
        path.rect(cd.x - cd.w, 0, cd.w * 2, cd.y);
        s.clip.path = path;
      }
    };

    const setLines = () => {
      const { width, height } = stateRef.current.rect;
      if (width <= 0 || height <= 0) return;
      const s = stateRef.current;
      s.lines = [];
      for (let i = 0; i < numberOfLines; i++) s.lines.push([]);
      s.discs.forEach((disc) => {
        for (let i = 0; i < numberOfLines; i++) {
          const angle = (i / numberOfLines) * Math.PI * 2;
          const p = { x: disc.x + Math.cos(angle) * disc.w, y: disc.y + Math.sin(angle) * disc.h };
          s.lines[i].push(p);
        }
      });

      const linesCanvas = new OffscreenCanvas(width, height);
      const lctx = linesCanvas.getContext('2d') as unknown as CanvasRenderingContext2D | null;
      if (!lctx) return;
      s.lines.forEach((line) => {
        lctx.save();
        let lineIsIn = false;
        line.forEach((p1, j) => {
          if (j === 0) return;
          const p0 = line[j - 1];
          const cd = s.clip.disc;
          if (!lineIsIn && cd && (lctx.isPointInPath(s.clip.path!, p1.x, p1.y) || lctx.isPointInPath(s.clip.path!, p0.x, p0.y))) {
            lineIsIn = true;
          } else if (lineIsIn) {
            lctx.clip(s.clip.path!);
          }
          lctx.beginPath();
          lctx.moveTo(p0.x, p0.y);
          lctx.lineTo(p1.x, p1.y);
          lctx.strokeStyle = strokeColor;
          lctx.lineWidth = 2;
          lctx.stroke();
          lctx.closePath();
        });
        lctx.restore();
      });
      s.linesCanvas = linesCanvas as unknown as HTMLCanvasElement;
    };

    const initParticle = (start = false): Particle => {
      const s = stateRef.current;
      const sx = s.particleArea.sx + s.particleArea.sw * Math.random();
      const ex = s.particleArea.ex + s.particleArea.ew * Math.random();
      const dx = ex - sx;
      const y = start ? s.particleArea.h * Math.random() : s.particleArea.h;
      const r = 0.5 + Math.random() * 4;
      const vy = 0.5 + Math.random();
      return {
        x: sx, sx, dx, y, vy, p: 0, r,
        c: `rgba(${particleRGBColor[0]}, ${particleRGBColor[1]}, ${particleRGBColor[2]}, ${Math.random()})`,
      };
    };

    const setParticles = () => {
      const { width, height } = stateRef.current.rect;
      if (width <= 0 || height <= 0) return;
      const s = stateRef.current;
      s.particles = [];
      const cd = s.clip.disc;
      if (!cd) return;
      s.particleArea = { sw: cd.w * 0.5, ew: cd.w * 2, h: height * 0.85, sx: 0, ex: 0 };
      s.particleArea.sx = (width - s.particleArea.sw) / 2;
      s.particleArea.ex = (width - s.particleArea.ew) / 2;
      const totalParticles = 100;
      for (let i = 0; i < totalParticles; i++) s.particles.push(initParticle(true));
    };

    const drawDiscs = () => {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2;
      const s = stateRef.current;
      const outer = s.startDisc;
      ctx.beginPath();
      ctx.ellipse(outer.x, outer.y, outer.w, outer.h, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.closePath();
      s.discs.forEach((disc, i) => {
        if (i % 5 !== 0) return;
        if (disc.w < s.clip.disc!.w - 5) {
          ctx.save();
          ctx.clip(s.clip.path!);
        }
        ctx.beginPath();
        ctx.ellipse(disc.x, disc.y, disc.w, disc.h, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.closePath();
        if (disc.w < s.clip.disc!.w - 5) ctx.restore();
      });
    };

    const drawLines = () => {
      const s = stateRef.current;
      if (s.linesCanvas) ctx.drawImage(s.linesCanvas, 0, 0);
    };

    const drawParticles = () => {
      const s = stateRef.current;
      ctx.save();
      ctx.clip(s.clip.path!);
      s.particles.forEach((p) => {
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.rect(p.x, p.y, p.r, p.r);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();
    };

    const moveDiscs = () => {
      stateRef.current.discs.forEach((disc) => {
        disc.p = (disc.p + 0.001) % 1;
        tweenDisc(disc);
      });
    };

    const moveParticles = () => {
      const s = stateRef.current;
      s.particles.forEach((p) => {
        p.p = 1 - p.y / s.particleArea.h;
        p.x = p.sx + p.dx * p.p;
        p.y -= p.vy;
        if (p.y < 0) {
          p.y = s.particleArea.h;
          Object.assign(p, initParticle());
        }
      });
    };

    const tick = () => {
      const { width, height, dpi } = stateRef.current.render;
      ctx.save();
      ctx.scale(dpi, dpi);
      ctx.clearRect(0, 0, width, height);
      moveDiscs();
      moveParticles();
      drawDiscs();
      drawLines();
      drawParticles();
      ctx.restore();
      rafRef.current = requestAnimationFrame(tick);
    };

    const init = () => {
      setSize();
      setDiscs();
      setLines();
      setParticles();
    };

    const onResize = () => {
      init();
    };

    init();
    rafRef.current = requestAnimationFrame(tick);
    window.addEventListener('resize', onResize);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [strokeColor, numberOfLines, numberOfDiscs, particleRGBColor]);

  return (
    <div ref={containerRef} className={cn('relative size-full overflow-hidden', className)} {...props}>
      <canvas ref={canvasRef} className="absolute inset-0 block size-full" />
      {children}
    </div>
  );
};

export default HoleBackground;
