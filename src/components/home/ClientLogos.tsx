import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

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

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              className="group relative flex items-center justify-center h-28 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 hover:bg-accent/50 transition-all duration-300 cursor-pointer p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
