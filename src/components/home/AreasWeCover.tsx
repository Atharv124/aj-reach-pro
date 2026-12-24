import { SectionScene } from '@/components/Visuals';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Navigation } from 'lucide-react';
import { coverageAreas as areas } from '@/lib/coverageAreas';
import { routeMaps } from '@/lib/routeMaps';


export function AreasWeCover() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="isolate py-20 relative overflow-hidden bg-gradient-to-b from-background to-violet-50/20">
      <SectionScene name="street-map" />
      <motion.div
        className="absolute top-20 right-[12%] w-36 h-36 rounded-full bg-gradient-to-br from-purple-200/15 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Areas We Cover
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional Leaflet Distribution across Lancashire.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {areas.map((area, i) => (
            <motion.div
              key={area}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-violet-100 shadow-soft hover:border-primary/40 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300"
              initial={{ opacity: 1, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.9 }}
              transition={{ duration: 0.35, delay: 0.25 + i * 0.05 }}
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground text-sm sm:text-base">{area}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Centred when it fits; scrolls from the first map (never clipped) when it does not. */}
        <div className="mt-10 overflow-x-auto pb-2 max-w-6xl mx-auto">
          <div className="flex gap-4 w-max mx-auto">
          {routeMaps.slice(0, 6).map((m) => (
            <figure key={m.id} className="shrink-0 flex flex-col items-center gap-2">
              <img src={m.src} alt={`Leaflet distribution route map — ${m.label}`} loading="lazy" className="h-56 sm:h-72 lg:h-[17rem] aspect-[103/160] rounded-xl border border-border object-cover shadow-soft bg-card" />
              <figcaption className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Navigation className="w-3.5 h-3.5" />
                GPS Tracking
              </figcaption>
            </figure>
          ))}
          </div>
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-10"
          initial={{ opacity: 1 }}
          animate={isInView ? { opacity: 1 } : { opacity: 1 }}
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
