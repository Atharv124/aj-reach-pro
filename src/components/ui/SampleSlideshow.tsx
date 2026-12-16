import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SlideImage {
  src: string;
  alt: string;
}

interface SampleSlideshowProps {
  images: SlideImage[];
  /** Tailwind aspect class for the big preview, e.g. "aspect-[148/210]" */
  previewAspect?: string;
  /** Tailwind aspect class for thumbnails */
  thumbAspect?: string;
  /** object-fit for the big preview */
  fit?: 'contain' | 'cover';
  interval?: number;
  className?: string;
  /** Width classes for the thumbnail buttons under the preview */
  thumbClassName?: string;
}

/** One large preview with a scrollable thumbnail strip below; auto-advances and pauses on hover. */
export function SampleSlideshow({
  images,
  previewAspect = 'aspect-[4/3]',
  thumbAspect = 'aspect-square',
  fit = 'contain',
  interval = 4000,
  className,
  thumbClassName = 'w-20 sm:w-24',
}: SampleSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  useEffect(() => setIndex(0), [images]);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [paused, count, interval]);

  // Keep the active thumbnail visible inside the strip without scrolling the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: 'smooth' });
  }, [index]);

  if (!count) return null;
  const current = images[Math.min(index, count - 1)];
  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  return (
    <div
      className={cn('w-full', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={cn('relative w-full max-h-[60vh] overflow-hidden rounded-2xl border border-border bg-muted/40 shadow-soft', previewAspect)}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className={cn('absolute inset-0 h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        </AnimatePresence>
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous example"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-soft hover:bg-background"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next example"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-soft hover:bg-background"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-2 right-2 rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-semibold text-foreground">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div ref={stripRef} className="relative mt-3 flex gap-2 overflow-x-auto pb-1 scroll-smooth">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Show ${img.alt}`}
              onClick={() => setIndex(i)}
              className={cn(
                'relative shrink-0 overflow-hidden rounded-lg border-2 bg-muted/40 transition-all',
                thumbAspect,
                thumbClassName,
                i === index ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
              )}
            >
              <img src={img.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SampleSlideshow;
