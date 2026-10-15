import { useRef } from 'react';
import { motion } from 'framer-motion';
import Autoplay from 'embla-carousel-autoplay';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

import { clientLogos as baseClients } from '@/lib/clientLogos';

// Duplicated (shuffled) so the auto-scrolling loop always looks full
const clients = [...baseClients, ...[...baseClients].reverse()];

export function ClientLogos() {
  const { ref, isInView } = useScrollAnimation();
  const autoplay = useRef(
    Autoplay({ delay: 2200, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section ref={ref} className="pt-8 pb-16 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Trusted by Local Businesses
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{ align: 'start', loop: true }}
            plugins={[autoplay.current]}
            className="px-10 sm:px-12"
          >
            <CarouselContent className="-ml-4">
              {clients.map((client, i) => (
                <CarouselItem
                  key={`${client.name}-${i}`}
                  className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
                >
                  <div className="h-24 sm:h-28 flex items-center justify-center rounded-xl bg-card border border-border p-1 transition-all hover:border-primary/30 hover:bg-violet-50">
                    <img
                      src={client.src}
                      alt={client.name}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-2 sm:-left-4 bg-white shadow-soft border-violet-200" />
            <CarouselNext className="-right-2 sm:-right-4 bg-white shadow-soft border-violet-200" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
