import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import client logos
import grovebite from '@/assets/clients/grovebite.png';
import fourElephants from '@/assets/clients/four-elephants.png';
import chesters from '@/assets/clients/chesters.png';
import daisyTandoori from '@/assets/clients/daisy-tandoori.png';
import gulshan from '@/assets/clients/gulshan.png';
import kanoha from '@/assets/clients/kanoha.png';
import krunchys from '@/assets/clients/krunchys.png';
import naafiah from '@/assets/clients/naafiah.png';
import smokies from '@/assets/clients/smokies.png';
import venicePapas from '@/assets/clients/venice-papas.png';

const clients = [
  { name: 'Grovebite', logo: grovebite },
  { name: 'Four Elephants', logo: fourElephants },
  { name: 'Chesters', logo: chesters },
  { name: 'Daisy Tandoori', logo: daisyTandoori },
  { name: 'Gulshan', logo: gulshan },
  { name: 'Kanoha', logo: kanoha },
  { name: "Krunchy's", logo: krunchys },
  { name: 'Naafiah', logo: naafiah },
  { name: 'Smokies', logo: smokies },
  { name: 'Venice Papas', logo: venicePapas },
];

// Duplicate for infinite loop effect
const duplicatedClients = [...clients, ...clients];

export function ClientLogos() {
  const { ref, isInView } = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Auto-scroll when in view and not hovered
  useEffect(() => {
    if (!emblaApi || !isInView || isHovered) return;

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 2500);

    return () => clearInterval(interval);
  }, [emblaApi, isInView, isHovered]);

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by Local Businesses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Service providers and growing brands across Lancashire and surrounding areas choose A&J Distribution.
          </p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/90 backdrop-blur-sm shadow-md border-border hover:bg-accent hidden sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Previous</span>
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/90 backdrop-blur-sm shadow-md border-border hover:bg-accent hidden sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Next</span>
          </Button>

          {/* Carousel */}
          <div className="overflow-hidden mx-0 sm:mx-14" ref={emblaRef}>
            <div className="flex">
              {duplicatedClients.map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="flex-shrink-0 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 pl-4"
                >
                  <div className="group relative flex items-center justify-center h-32 sm:h-36 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 hover:bg-accent/50 transition-all duration-300 cursor-pointer p-6">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-20 sm:max-h-24 max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gradient overlays for smooth edges */}
          <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-background to-transparent pointer-events-none z-[5] hidden sm:block" />
          <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-background to-transparent pointer-events-none z-[5] hidden sm:block" />
        </motion.div>

        {/* Mobile navigation dots indicator */}
        <div className="flex justify-center gap-2 mt-6 sm:hidden">
          <Button
            variant="outline"
            size="sm"
            onClick={scrollPrev}
            className="h-8 px-4"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={scrollNext}
            className="h-8 px-4"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
