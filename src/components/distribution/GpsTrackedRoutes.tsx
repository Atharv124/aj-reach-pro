import { SectionScene } from '@/components/Visuals';
import { useId, useRef, useState } from 'react';
import { Route, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { routeMaps } from '@/lib/routeMaps';
import { deliveryPhotos } from '@/lib/deliveryPhotos';

type Item = { id: string; src: string; kind: 'map' | 'photo'; label?: string };

// Alternate route maps and delivery photos, then append the remaining maps.
const items: Item[] = (() => {
  const out: Item[] = [];
  const max = Math.max(routeMaps.length, deliveryPhotos.length);
  for (let i = 0; i < max; i++) {
    if (routeMaps[i]) out.push({ id: routeMaps[i].id, src: routeMaps[i].src, kind: 'map' });
    if (deliveryPhotos[i]) out.push({ id: deliveryPhotos[i].id, src: deliveryPhotos[i].src, kind: 'photo', label: deliveryPhotos[i].id.startsWith('street-') ? deliveryPhotos[i].label : undefined });
  }
  return out;
})();

const altFor = (item: Item) =>
  item.kind === 'map' ? 'GPS-tracked leaflet distribution route map' : `Leaflets out on delivery${item.label ? ` — ${item.label}` : ''}`;

export function GpsTrackedRoutes() {
  const headingId = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const current = selected === null ? undefined : items[selected];
  const move = (d: number) => setSelected((i) => (i === null ? null : (i + d + items.length) % items.length));
  const scrollStrip = (d: number) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="relative isolate py-16 sm:py-20 bg-secondary/50" aria-labelledby={headingId}>
      <SectionScene name="street-map" />
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4">
            <Route className="h-4 w-4" /> Proof of Delivery
          </span>
          <h2 id={headingId} className="text-3xl sm:text-4xl font-bold text-foreground mb-4">GPS-Tracked Distribution Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real route maps and delivery photos from our leaflet distribution campaigns.</p>
        </div>

        <div className="relative">
          <div
            ref={stripRef}
            className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-3"
            aria-label="Route maps and delivery photos"
          >
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(index)}
                aria-label="View full size"
                className="snap-start shrink-0 w-[44%] sm:w-[30%] lg:w-[18%] overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-transform hover:-translate-y-1"
              >
                <img
                  src={item.src}
                  alt={altFor(item)}
                  loading="lazy"
                  decoding="async"
                  className={cn('w-full aspect-[3/4]', item.kind === 'map' ? 'object-contain' : 'object-cover')}
                />
              </button>
            ))}
          </div>
          <Button variant="outline" size="icon" aria-label="Scroll left" onClick={() => scrollStrip(-1)} className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 rounded-full shadow-soft">
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon" aria-label="Scroll right" onClick={() => scrollStrip(1)} className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 rounded-full shadow-soft">
            <ChevronRight />
          </Button>
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">Swipe or use the arrows to see all {items.length} photos. Tap any photo to enlarge.</p>
      </div>

      <Dialog open={current !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[95dvh] p-4 sm:p-5 gap-3 rounded-lg" onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
          <DialogTitle className="pr-8">{current?.kind === 'map' ? 'GPS Route Map' : `Out on Delivery${current?.label ? ` — ${current.label}` : ''}`}</DialogTitle>
          <DialogDescription className="sr-only">Client-supplied distribution photo.</DialogDescription>
          {current && <img src={current.src} alt={altFor(current)} className="h-[min(70dvh,900px)] w-full object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></Button>
            <span className="text-sm text-muted-foreground">{selected === null ? 0 : selected + 1} / {items.length}</span>
            <Button variant="outline" size="icon" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
