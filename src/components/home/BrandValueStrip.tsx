import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Paintbrush, Printer, Truck, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import BorderGlow from '@/components/ui/BorderGlow';
import { SectionScene, visual } from '@/components/Visuals';

interface ServiceButton {
  icon: LucideIcon;
  label: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

const SERVICES: ServiceButton[] = [
  { icon: Paintbrush, label: 'Design', description: 'Eye-catching artwork tailored to your brand', href: '/printing', image: 'simple-star', imageAlt: 'Folded menu artwork designed for Simple Star' },
  { icon: Printer, label: 'Print', description: 'Full-colour printing on quality paper stocks', href: '/printing', image: 'printed-leaflets', imageAlt: 'A handful of freshly printed full-colour leaflets' },
  { icon: Truck, label: 'Deliver', description: 'GPS-Tracked Door-to-Door Leaflet Distribution', href: '/distribution', image: 'clayton-close', imageAlt: 'Leaflets out for delivery on Clayton Close' },
];

export function BrandValueStrip() {
  const { ref, isInView } = useScrollAnimation();


  return (
    <section ref={ref} className="relative isolate py-16 bg-background">
      <SectionScene name="delivery-route" />
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 1, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 10 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-xl sm:text-2xl text-foreground font-medium">
                <span>Everything You Need</span>
                <span className="text-muted-foreground">for Door-to-Door Leaflet Marketing</span>
              </div>

              {/* Glowing service buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
                {SERVICES.map(({ icon: Icon, label, description, href, image, imageAlt }, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 1, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 16 }}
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
                        className="group flex h-auto w-full whitespace-normal flex-col items-center justify-start gap-4 overflow-hidden rounded-[18px] p-0 pb-7 text-foreground transition-colors hover:text-primary"
                      >
                        <Link to={href}>
                        <img src={visual(image)} alt={imageAlt} loading="lazy" className="h-48 w-full object-cover object-[center_80%] transition-transform duration-500 group-hover:scale-105" />
                        <span className="flex items-center gap-3 text-2xl font-semibold">
                          <Icon className="!h-9 !w-9 text-primary transition-transform duration-300 group-hover:scale-110" />
                          {label}
                        </span>
                        <span className="text-base font-normal text-muted-foreground px-6 text-center leading-snug sm:min-h-[2.75rem]">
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
