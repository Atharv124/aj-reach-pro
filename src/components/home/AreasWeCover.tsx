import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Area {
  name: string;
  // OSM bbox: left,bottom,right,top
  bbox: string;
  marker: string; // lat,lon
}

const areas: Area[] = [
  { name: 'Manchester', bbox: '-2.32,53.40,-2.16,53.52', marker: '53.4808,-2.2426' },
  { name: 'Preston', bbox: '-2.78,53.73,-2.62,53.82', marker: '53.7632,-2.7031' },
  { name: 'Blackpool', bbox: '-3.10,53.78,-2.95,53.86', marker: '53.8175,-3.0357' },
  { name: 'Salford', bbox: '-2.36,53.46,-2.24,53.53', marker: '53.4875,-2.2901' },
  { name: 'Burnley', bbox: '-2.30,53.76,-2.18,53.82', marker: '53.7890,-2.2480' },
  { name: 'Warrington', bbox: '-2.66,53.36,-2.50,53.43', marker: '53.3900,-2.5970' },
  { name: 'Wigan', bbox: '-2.70,53.51,-2.55,53.58', marker: '53.5450,-2.6325' },
  { name: 'Bolton', bbox: '-2.50,53.54,-2.36,53.61', marker: '53.5780,-2.4280' },
  { name: 'Stockport', bbox: '-2.22,53.37,-2.07,53.45', marker: '53.4106,-2.1575' },
  { name: 'Bury', bbox: '-2.36,53.55,-2.23,53.62', marker: '53.5933,-2.2966' },
  { name: 'Oldham', bbox: '-2.18,53.51,-2.04,53.58', marker: '53.5409,-2.1114' },
  { name: 'Lancaster', bbox: '-2.86,54.02,-2.72,54.09', marker: '54.0466,-2.8007' },
];

function MapTile({ area }: { area: Area }) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${area.bbox}&layer=mapnik&marker=${area.marker}`;
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-violet-100 bg-violet-50/40">
      <iframe
        title={`Map of ${area.name}`}
        src={src}
        className="absolute inset-0 w-full h-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <div className="flex items-center gap-2 text-white">
          <MapPin className="w-4 h-4" />
          <span className="font-semibold text-sm">{area.name}</span>
        </div>
      </div>
    </div>
  );
}

export function AreasWeCover() {
  const { ref, isInView } = useScrollAnimation();
  const [activeTab, setActiveTab] = useState<'all' | 'lancashire' | 'greaterMcr'>('all');

  const filtered = areas.filter((a) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'lancashire')
      return ['Preston', 'Blackpool', 'Burnley', 'Lancaster'].includes(a.name);
    return ['Manchester', 'Salford', 'Wigan', 'Bolton', 'Stockport', 'Bury', 'Oldham', 'Warrington'].includes(a.name);
  });

  const tabs: { key: typeof activeTab; label: string }[] = [
    { key: 'all', label: 'All Areas' },
    { key: 'greaterMcr', label: 'Greater Manchester' },
    { key: 'lancashire', label: 'Lancashire' },
  ];

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-violet-50/20">
      <motion.div
        className="absolute top-20 right-[12%] w-36 h-36 rounded-full bg-gradient-to-br from-purple-200/15 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Areas We Cover
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional leaflet distribution across the North-West of England.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="inline-flex bg-violet-50 border border-violet-100 rounded-full p-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'px-4 sm:px-5 py-2 text-sm font-medium rounded-full transition-all',
                  activeTab === tab.key
                    ? 'bg-white text-primary shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filtered.map((area) => (
            <MapTile key={area.name} area={area} />
          ))}
        </motion.div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Need coverage outside these areas?{' '}
          <a href="/contact" className="text-primary hover:underline">
            Contact us
          </a>
        </motion.p>
      </div>
    </section>
  );
}
