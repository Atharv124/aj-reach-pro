import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin } from 'lucide-react';
import { coverageAreas as areas } from '@/lib/coverageAreas';
import { routeMaps } from '@/lib/routeMaps';


export function AreasWeCover() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-violet-50/20">
      <motion.div
        className="absolute top-20 right-[12%] w-36 h-36 rounded-full bg-gradient-to-br from-purple-200/15 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-10"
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
            Professional leaflet distribution across Lancashire.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {areas.map((area, i) => (
            <motion.div
              key={area}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-violet-100 shadow-soft hover:border-primary/40 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, delay: 0.25 + i * 0.05 }}
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground text-sm sm:text-base">{area}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex gap-3 justify-start sm:justify-center overflow-x-auto pb-2 max-w-5xl mx-auto">
          {routeMaps.slice(0, 7).map((m) => (
            <img key={m.id} src={m.src} alt={`Leaflet distribution route map — ${m.label}`} loading="lazy" className="h-32 sm:h-40 aspect-[103/160] shrink-0 rounded-lg border border-border object-cover shadow-soft bg-card" />
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-10"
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
