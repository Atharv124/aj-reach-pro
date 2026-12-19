import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import BorderGlow from '@/components/ui/BorderGlow';

interface ServiceButton {
  icon: LucideIcon;
  label: string;
  description: string;
  href: string;
}

const SERVICES: ServiceButton[] = [
  { icon: Paintbrush, label: 'Design', description: 'Eye-catching artwork tailored to your brand', href: '/printing' },
  { icon: Printer, label: 'Print', description: 'Full-colour printing on quality paper stocks', href: '/printing' },
  { icon: Truck, label: 'Deliver', description: 'GPS-Tracked Leaflet Distribution', href: '/distribution' },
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
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-xl sm:text-2xl text-foreground font-medium">
                <span>Everything You Need</span>
                <span className="text-muted-foreground">for Door-to-Door Leaflet Marketing</span>
              </div>

              {/* Glowing service buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
                {SERVICES.map(({ icon: Icon, label, description, href }, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-[300px]"
                  >
                    <BorderGlow
                      borderRadius={18}
                      glowRadius={22}
                      rotationDuration={5}
                      glowIntensity={1}
                    >
                      <Button asChild variant="ghost"
                        className="group flex h-auto min-h-[160px] w-full whitespace-normal flex-col items-center justify-center gap-4 px-6 py-8 text-foreground transition-colors hover:text-primary"
                      >
                        <Link to={href}>
                        <span className="flex items-center gap-3 text-2xl font-semibold">
                          <Icon className="!h-9 !w-9 text-primary transition-transform duration-300 group-hover:scale-110" />
                          {label}
                        </span>
                        <span className="text-base font-normal text-muted-foreground text-center leading-snug">
                          {description}
                        </span>
                      </Link>
                      </Button>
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
