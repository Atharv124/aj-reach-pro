import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck } from 'lucide-react';

const values = [
  { icon: Paintbrush, label: 'DESIGN' },
  { icon: Printer, label: 'PRINT' },
  { icon: Truck, label: 'DELIVER' },
];

export function BrandValueStrip() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {/* Value pills */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-6">
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary border border-border"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <value.icon className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground tracking-wide">{value.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Tagline with animated underline */}
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-xl sm:text-2xl text-foreground font-medium">
              Everything You Need, All In One Place
            </p>
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '60%' } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
