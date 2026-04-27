import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck } from 'lucide-react';
import Dock, { type DockItemData } from '@/components/ui/Dock';

export function BrandValueStrip() {
  const { ref, isInView } = useScrollAnimation();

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

          {/* Static service summary */}
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="space-y-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-xl sm:text-2xl text-foreground font-medium">
                <span>Everything You Need</span>
                <span className="text-muted-foreground">for door-to-door growth</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {[
                  { icon: Paintbrush, label: 'Design' },
                  { icon: Printer, label: 'Print' },
                  { icon: Truck, label: 'Deliver' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex min-w-[120px] items-center justify-center gap-2 rounded-lg border border-border/60 bg-card/80 px-4 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur-sm sm:text-base"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm sm:text-base text-muted-foreground">
                One team to plan it, print it and put it through the right doors.
              </p>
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
