import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin } from 'lucide-react';

const areas = [
  'Manchester',
  'Preston',
  'Blackpool',
  'Salford',
  'Burnley',
  'Warrington',
  'Wigan',
  'Bolton',
  'Stockport',
  'Bury',
  'Oldham',
  'Lancaster',
];

export function AreasWeCover() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-violet-50/30 via-purple-50/20 to-blue-50/10 relative overflow-hidden">
      <motion.div
        className="absolute top-20 right-[12%] w-36 h-36 rounded-full bg-gradient-to-br from-purple-200/15 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Areas We Cover
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional leaflet distribution across the North-West of England
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
          {areas.map((area, index) => (
            <motion.div
              key={area}
              className="group flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-background border border-border hover:border-primary hover:bg-accent/50 transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                {area}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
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
