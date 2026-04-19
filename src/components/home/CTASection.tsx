import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';
import { HoleBackground } from '@/components/ui/HoleBackground';

export function CTASection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0b0418]">
      <HoleBackground
        strokeColor="#7c3aed"
        numberOfLines={50}
        numberOfDiscs={50}
        particleRGBColor={[192, 132, 252]}
        className="min-h-[520px] flex items-center justify-center py-24"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Ready to Reach More Local Customers?
            </h2>
            <p className="text-xl text-white/85 mb-10 drop-shadow">
              Get your free leaflet distribution quote today and start seeing real results.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 shadow-elevated"
                >
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-white/50 text-white bg-white/10 hover:bg-white/20"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  07473 444003
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </HoleBackground>
    </section>
  );
}
