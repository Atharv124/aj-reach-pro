import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import CircularGallery from '@/components/ui/CircularGallery';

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

const galleryItems = [
  { image: grovebite, text: 'Grovebite' },
  { image: fourElephants, text: 'Four Elephants' },
  { image: chesters, text: 'Chesters' },
  { image: daisyTandoori, text: 'Daisy Tandoori' },
  { image: gulshan, text: 'Gulshan' },
  { image: kanoha, text: 'Kanoha' },
  { image: krunchys, text: "Krunchy's" },
  { image: naafiah, text: 'Naafiah' },
  { image: smokies, text: 'Smokies' },
  { image: venicePapas, text: 'Venice Papas' },
];

export function ClientLogos() {
  const { ref, isInView } = useScrollAnimation();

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

        <div className="relative h-[500px] sm:h-[600px] w-full">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="hsl(var(--foreground))"
            borderRadius={0.05}
            scrollEase={0.02}
          />
        </div>
      </div>
    </section>
  );
}
