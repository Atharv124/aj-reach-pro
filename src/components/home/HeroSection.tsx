import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary/10 via-accent/40 to-primary/5">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Abstract map pattern */}
        <motion.div
          className="absolute top-20 right-[10%] w-96 h-96 opacity-10"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-primary">
            <path
              fill="currentColor"
              d="M47.5,-51.2C59.9,-39.4,67.2,-22.3,68.3,-5.1C69.4,12.2,64.3,29.5,53.3,42.4C42.3,55.3,25.3,63.7,7.2,66.4C-11,69.1,-30.2,66,-44.2,55.5C-58.1,45,-66.8,27,-68.8,8.2C-70.8,-10.6,-66,-30.2,-54.1,-42.4C-42.2,-54.6,-23.2,-59.5,-3.6,-56.6C16,-53.7,35.1,-63,47.5,-51.2Z"
              transform="translate(100 100)"
            />
          </svg>
        </motion.div>

        {/* Floating location pins */}
        {[
          { top: '25%', left: '15%', delay: 0 },
          { top: '60%', left: '8%', delay: 0.5 },
          { top: '35%', right: '20%', delay: 1 },
          { top: '70%', right: '15%', delay: 1.5 },
        ].map((pin, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20"
            style={{ top: pin.top, left: pin.left, right: pin.right }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3,
              delay: pin.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <MapPin className="w-12 h-12" />
          </motion.div>
        ))}

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Trusted by 250+ businesses across the North-West
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Precision Leaflet Distribution for Businesses That{' '}
            <span className="text-primary">Want Results</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Targeted door-to-door leaflet distribution, professional printing, and custom design 
            delivered with accuracy and reliability across Lancashire and beyond.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="text-lg px-8 py-6 shadow-elevated">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
              >
                View Services
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-auto fill-background"
          preserveAspectRatio="none"
        >
          <path d="M0,64 C480,120 960,0 1440,64 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
