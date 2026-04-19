import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin } from 'lucide-react';
import GlassIcons from '@/components/ui/GlassIcons';

const areas: { label: string; color: string }[] = [
  { label: 'Manchester', color: 'violet' },
  { label: 'Preston', color: 'purple' },
  { label: 'Blackpool', color: 'blue' },
  { label: 'Salford', color: 'indigo' },
  { label: 'Burnley', color: 'fuchsia' },
  { label: 'Warrington', color: 'violet' },
  { label: 'Wigan', color: 'purple' },
  { label: 'Bolton', color: 'indigo' },
  { label: 'Stockport', color: 'blue' },
  { label: 'Bury', color: 'fuchsia' },
  { label: 'Oldham', color: 'violet' },
  { label: 'Lancaster', color: 'purple' },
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
