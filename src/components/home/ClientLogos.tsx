import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const clients = [
  'Curtis Law',
  'Naafiah',
  'Twenty One',
  'Fast Move',
  'Chesters',
  'Godfather',
  'Park House Dental',
  'Trifit',
  'Sliders',
  'Matalan',
  'Mobile Carpets',
  'Pizza House',
  'Taj Restaurant',
  'Red Rose',
  'Property Matters',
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
              key={client}
              className="group relative flex items-center justify-center h-24 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 hover:bg-accent/50 transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              {/* Placeholder for actual logos */}
              <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors text-center px-2">
                {client}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Upload your actual logos to replace these placeholders
        </motion.p>
      </div>
    </section>
  );
}
