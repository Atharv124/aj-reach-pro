import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Route, Calendar, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RouteSample {
  id: string;
  area: string;
  date: string;
  leaflets: string;
  distributor: string;
  bbox: string;
  marker: string;
}

const routes: RouteSample[] = [
  {
    id: 'manchester',
    area: 'Manchester (M14)',
    date: 'Recent campaign',
    leaflets: '4,200 leaflets',
    distributor: 'Team A',
    bbox: '-2.245,53.445,-2.195,53.475',
    marker: '53.4600,-2.2200',
  },
  {
    id: 'bolton',
    area: 'Bolton (BL1)',
    date: 'Recent campaign',
    leaflets: '3,500 leaflets',
    distributor: 'Team B',
    bbox: '-2.460,53.570,-2.395,53.605',
    marker: '53.5878,-2.4282',
  },
  {
    id: 'preston',
    area: 'Preston (PR1)',
    date: 'Recent campaign',
    leaflets: '2,800 leaflets',
    distributor: 'Team A',
    bbox: '-2.730,53.750,-2.675,53.785',
    marker: '53.7632,-2.7031',
  },
  {
    id: 'salford',
    area: 'Salford (M6)',
    date: 'Recent campaign',
    leaflets: '3,100 leaflets',
    distributor: 'Team C',
    bbox: '-2.330,53.475,-2.260,53.510',
    marker: '53.4875,-2.2901',
  },
];

export function GpsTrackedRoutes() {
  const { ref, isInView } = useScrollAnimation();
  const [active, setActive] = useState(routes[0].id);
  const current = routes.find((r) => r.id === active) ?? routes[0];

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-b from-background to-violet-50/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Route className="w-3.5 h-3.5" />
            Proof of Delivery
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            GPS-Tracked Distribution Routes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every campaign comes with GPS-tracked maps shared with you — full transparency on where your leaflets were delivered.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center mb-8 overflow-x-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="inline-flex bg-violet-50 border border-violet-100 rounded-full p-1">
            {routes.map((r) => (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={cn(
                  'px-4 sm:px-5 py-2 text-sm font-medium rounded-full transition-all whitespace-nowrap',
                  active === r.id
                    ? 'bg-white text-primary shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {r.area}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-start">
          {/* Map (large) */}
          <motion.div
            className="lg:col-span-2 relative h-[420px] w-full overflow-hidden rounded-2xl border border-violet-100 shadow-elevated bg-violet-50/40"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              <motion.iframe
                key={current.id}
                title={`GPS-tracked route in ${current.area}`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${current.bbox}&layer=mapnik&marker=${current.marker}`}
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute top-3 left-3 bg-white/95 backdrop-blur rounded-lg px-3 py-2 shadow-soft">
              <div className="flex items-center gap-2 text-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">{current.area}</span>
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-card border border-border rounded-2xl p-5 shadow-soft">
              <h3 className="font-bold text-lg text-foreground mb-4">Campaign Details</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <div className="text-muted-foreground">Date</div>
                    <div className="font-medium text-foreground">{current.date}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <div className="text-muted-foreground">Delivered</div>
                    <div className="font-medium text-foreground">{current.leaflets}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Route className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <div className="text-muted-foreground">Distributor</div>
                    <div className="font-medium text-foreground">{current.distributor}</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-violet-100/40 border border-violet-100 rounded-2xl p-5">
              <p className="text-sm text-foreground leading-relaxed">
                <span className="font-semibold">Daily route reports</span> are shared with every client — so you always know exactly where your leaflets went.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
