import { useState } from 'react';
import { Route, Expand, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { routeMaps } from '@/lib/routeMaps';

export function GpsTrackedRoutes() {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : routeMaps[selected];
  const move = (direction: number) => {
    setSelected((index) => index === null ? null : (index + direction + routeMaps.length) % routeMaps.length);
  };

  return (
    <section className="py-16 sm:py-20 bg-secondary/50" aria-labelledby="route-maps-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4">
            <Route className="h-4 w-4" /> Proof of Delivery
          </span>
          <h2 id="route-maps-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">GPS-Tracked Distribution Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real route maps from our leaflet distribution campaigns.</p>
        </div>
        <div className="max-h-[min(70vh,680px)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-background/60 p-3 sm:p-5 shadow-soft" tabIndex={0} aria-label="Scrollable route map gallery">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
          {routeMaps.map((map, index) => (
            <Button key={map.id} variant="outline" onClick={() => setSelected(index)} aria-label={`View ${map.label} map`} className="group h-auto min-w-0 flex-col items-stretch gap-0 overflow-hidden p-0 rounded-lg bg-card shadow-soft">
              <img src={map.src} alt={`GPS-tracked leaflet distribution map — ${map.label}`} loading="lazy" decoding="async" className="aspect-[103/160] w-full object-contain" />
              <span className="flex items-center justify-between px-3 py-3 text-card-foreground">
                {map.label}<Expand className="h-4 w-4 text-primary" />
              </span>
            </Button>
          ))}
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">Scroll inside the box to see all {routeMaps.length} routes.</p>
      </div>
      <Dialog open={current !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-3xl max-h-[95dvh] p-4 sm:p-5 gap-3 rounded-lg" onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
          <DialogTitle className="pr-8">{current?.label} — GPS Route Map</DialogTitle>
          <DialogDescription className="sr-only">Client-supplied distribution route photo.</DialogDescription>
          {current && <img src={current.src} alt={`${current.label} full-size GPS distribution map`} className="h-[min(70dvh,900px)] w-full object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" aria-label="Previous route map" title="Previous route map" onClick={() => move(-1)}><ChevronLeft /></Button>
            <span className="text-sm text-muted-foreground">{selected === null ? 0 : selected + 1} / {routeMaps.length}</span>
            <Button variant="outline" size="icon" aria-label="Next route map" title="Next route map" onClick={() => move(1)}><ChevronRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}