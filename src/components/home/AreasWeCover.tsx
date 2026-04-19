import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin } from 'lucide-react';
import GlassIcons from '@/components/ui/GlassIcons';

const BRAND_GRADIENT = 'linear-gradient(hsl(210, 85%, 60%), hsl(220, 85%, 50%))';

const areas: { label: string; color: string }[] = [
  { label: 'Manchester', color: BRAND_GRADIENT },
  { label: 'Preston', color: BRAND_GRADIENT },
  { label: 'Blackpool', color: BRAND_GRADIENT },
  { label: 'Salford', color: BRAND_GRADIENT },
  { label: 'Burnley', color: BRAND_GRADIENT },
  { label: 'Warrington', color: BRAND_GRADIENT },
  { label: 'Wigan', color: BRAND_GRADIENT },
  { label: 'Bolton', color: BRAND_GRADIENT },
  { label: 'Stockport', color: BRAND_GRADIENT },
  { label: 'Bury', color: BRAND_GRADIENT },
  { label: 'Oldham', color: BRAND_GRADIENT },
  { label: 'Lancaster', color: BRAND_GRADIENT },
];

export function AreasWeCover() {
  const { ref, isInView } = useScrollAnimation();

  const items = areas.map((a) => ({
    icon: <MapPin className="w-6 h-6" strokeWidth={2} />,
    color: a.color,
    label: a.label,
  }));

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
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
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Areas We Cover
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional leaflet distribution across the North-West of England
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <GlassIcons items={items} />
        </motion.div>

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
