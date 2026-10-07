import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck, type LucideIcon } from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow';

interface ServiceButton {
  icon: LucideIcon;
  label: string;
  description: string;
  targetId: string;
}

const SERVICES: ServiceButton[] = [
  { icon: Paintbrush, label: 'Design', description: 'Eye-catching artwork tailored to your brand', targetId: 'design-services' },
  { icon: Printer, label: 'Print', description: 'Full-colour printing on quality paper stocks', targetId: 'printing-services' },
  { icon: Truck, label: 'Deliver', description: 'GPS-tracked door-to-door distribution', targetId: 'leaflet-distribution' },
];

export function BrandValueStrip() {
  const { ref, isInView } = useScrollAnimation();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-xl sm:text-2xl text-foreground font-medium">
                <span>Everything You Need</span>
                <span className="text-muted-foreground">for door-to-door growth</span>
              </div>

              {/* Glowing service buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
                {SERVICES.map(({ icon: Icon, label, description, targetId }, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="cursor-pointer"
                  >
                    <BorderGlow
                      borderRadius={18}
                      glowRadius={22}
                      rotationDuration={5}
                      glowIntensity={1}
                    >
                      <button
                        type="button"
                        onClick={() => scrollTo(targetId)}
                        className="group flex min-w-[190px] sm:min-w-[220px] flex-col items-center justify-center gap-1.5 px-7 py-5 text-foreground transition-colors hover:text-primary"
                      >
                        <span className="flex items-center gap-3 text-base sm:text-lg font-semibold">
                          <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                          {label}
                        </span>
                        <span className="text-xs sm:text-sm font-normal text-muted-foreground text-center leading-snug">
                          {description}
                        </span>
                      </button>
                    </BorderGlow>
                  </motion.div>
                ))}
              </div>

              <p className="text-sm sm:text-base text-muted-foreground pt-2">
                One team to plan it, print it and put it through the right doors.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
