import { useState } from 'react';
import { Route, Camera, Expand, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { routeMaps } from '@/lib/routeMaps';
import { deliveryPhotos } from '@/lib/deliveryPhotos';

type GalleryTab = 'routes' | 'deliveries';

const galleries = {
  routes: routeMaps,
  deliveries: deliveryPhotos,
} as const;

export function GpsTrackedRoutes() {
  const [tab, setTab] = useState<GalleryTab>('routes');
  const [selected, setSelected] = useState<number | null>(null);
  const items = galleries[tab];
  const current = selected === null ? undefined : items[selected];
  const move = (direction: number) => {
    setSelected((index) => index === null ? null : (index + direction + items.length) % items.length);
  };

  const switchTab = (next: GalleryTab) => {
    setTab(next);
    setSelected(null);
  };

  const isDelivery = tab === 'deliveries';

  return (
    <section className="py-16 sm:py-20 bg-secondary/50" aria-labelledby="route-maps-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4">
            <Route className="h-4 w-4" /> Proof of Delivery
          </span>
          <h2 id="route-maps-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">GPS-Tracked Distribution Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real route maps and delivery photos from our leaflet distribution campaigns.</p>
        </div>
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-violet-50 border border-violet-100 rounded-full p-1.5">
            <button
              onClick={() => switchTab('routes')}
              aria-pressed={tab === 'routes'}
              className={cn(
                'inline-flex items-center gap-2 px-5 sm:px-6 py-2 text-sm sm:text-base font-semibold rounded-full transition-all',
                tab === 'routes' ? 'bg-gradient-to-r from-primary to-violet-600 text-white shadow-md' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Route className="h-4 w-4" /> Route Maps ({routeMaps.length})
            </button>
            <button
              onClick={() => switchTab('deliveries')}
              aria-pressed={tab === 'deliveries'}
              className={cn(
                'inline-flex items-center gap-2 px-5 sm:px-6 py-2 text-sm sm:text-base font-semibold rounded-full transition-all',
                tab === 'deliveries' ? 'bg-gradient-to-r from-primary to-violet-600 text-white shadow-md' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Camera className="h-4 w-4" /> Out on Deliveries ({deliveryPhotos.length})
            </button>
          </div>
        </div>
        <div className="max-h-[min(70vh,680px)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-background/60 p-3 sm:p-5 shadow-soft" tabIndex={0} aria-label="Scrollable distribution gallery">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
          {items.map((item, index) => (
            <Button key={item.id} variant="outline" onClick={() => setSelected(index)} aria-label={`View ${item.label}`} className="group h-auto min-w-0 flex-col items-stretch gap-0 overflow-hidden p-0 rounded-lg bg-card shadow-soft">
              <img src={item.src} alt={isDelivery ? `Leaflet distribution in action — ${item.label}` : `GPS-tracked leaflet distribution map — ${item.label}`} loading="lazy" decoding="async" className={cn('w-full', isDelivery ? 'aspect-[3/4] object-cover' : 'aspect-[103/160] object-contain')} />
              <span className="flex items-center justify-between px-3 py-3 text-card-foreground">
                {item.label}<Expand className="h-4 w-4 text-primary" />
              </span>
            </Button>
          ))}
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">Scroll inside the box to see all {items.length} {isDelivery ? 'delivery photos' : 'routes'}.</p>
      </div>
      <Dialog open={current !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[95dvh] p-4 sm:p-5 gap-3 rounded-lg" onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
          <DialogTitle className="pr-8">{current?.label} — {isDelivery ? 'Delivery Photo' : 'GPS Route Map'}</DialogTitle>
          <DialogDescription className="sr-only">Client-supplied distribution photo.</DialogDescription>
          {current && <img src={current.src} alt={`${current.label} full-size distribution photo`} className="h-[min(70dvh,900px)] w-full object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" aria-label="Previous photo" title="Previous photo" onClick={() => move(-1)}><ChevronLeft /></Button>
            <span className="text-sm text-muted-foreground">{selected === null ? 0 : selected + 1} / {items.length}</span>
            <Button variant="outline" size="icon" aria-label="Next photo" title="Next photo" onClick={() => move(1)}><ChevronRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
