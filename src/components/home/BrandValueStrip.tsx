import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck } from 'lucide-react';
import Dock, { type DockItemData } from '@/components/ui/Dock';

const ROTATING_WORDS = ['Design', 'Print', 'Delivery', 'All In One Place'];

export function BrandValueStrip() {
  const { ref, isInView } = useScrollAnimation();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const items: DockItemData[] = [
    {
      icon: <Paintbrush className="w-6 h-6" />,
      label: 'DESIGN',
      onClick: () => {
        document.getElementById('design-services')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      icon: <Printer className="w-6 h-6" />,
      label: 'PRINT',
      onClick: () => {
        document.getElementById('printing-services')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      icon: <Truck className="w-6 h-6" />,
      label: 'DELIVER',
      onClick: () => {
        document.getElementById('leaflet-distribution')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
  ];

  return (
    <section ref={ref} className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {/* Magnifying Dock with Design / Print / Deliver */}
          <div className="flex justify-center mb-8 h-[90px] items-end">
            <Dock
              items={items}
              panelHeight={64}
              baseItemSize={52}
              magnification={64}
              dockHeight={90}
              distance={140}
            />
          </div>

          {/* Tagline with rotating words */}
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-2 text-xl sm:text-2xl text-foreground font-medium">
              <span>Everything You Need,</span>
              <span className="relative inline-grid px-3 py-1 rounded-lg bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-md overflow-hidden">
                <span aria-hidden className="invisible whitespace-nowrap [grid-area:1/1]">All In One Place</span>
                <span className="relative [grid-area:1/1] flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={ROTATING_WORDS[wordIndex]}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="block whitespace-nowrap"
                    >
                      {ROTATING_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </div>
            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full"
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
