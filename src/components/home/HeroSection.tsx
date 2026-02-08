import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-50/60" />
      
      {/* Flowing abstract shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large flowing shape - top right */}
        <motion.div
          className="absolute -top-20 -right-32 w-[600px] h-[600px]"
          animate={{
            y: [0, 15, 0],
            rotate: [0, 3, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(217, 91%, 70%)" stopOpacity="0.15" />
                <stop offset="50%" stopColor="hsl(250, 60%, 75%)" stopOpacity="0.1" />
                <stop offset="100%" stopColor="hsl(280, 50%, 80%)" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <path
              fill="url(#gradient1)"
              d="M47.5,-51.2C59.9,-39.4,67.2,-22.3,68.3,-5.1C69.4,12.2,64.3,29.5,53.3,42.4C42.3,55.3,25.3,63.7,7.2,66.4C-11,69.1,-30.2,66,-44.2,55.5C-58.1,45,-66.8,27,-68.8,8.2C-70.8,-10.6,-66,-30.2,-54.1,-42.4C-42.2,-54.6,-23.2,-59.5,-3.6,-56.6C16,-53.7,35.1,-63,47.5,-51.2Z"
              transform="translate(200 200) scale(2)"
            />
          </svg>
        </motion.div>

        {/* Medium flowing shape - left */}
        <motion.div
          className="absolute top-1/3 -left-20 w-[500px] h-[500px]"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(230, 70%, 75%)" stopOpacity="0.12" />
                <stop offset="100%" stopColor="hsl(260, 60%, 80%)" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <path
              fill="url(#gradient2)"
              d="M39.5,-48.6C52.9,-40.5,66.8,-30.5,71.7,-17C76.6,-3.5,72.5,13.5,64.2,27.5C55.9,41.5,43.4,52.5,29.1,58.4C14.8,64.3,-1.3,65.1,-16.8,61.1C-32.3,57.1,-47.2,48.3,-56.8,35.3C-66.4,22.3,-70.7,5.1,-68.1,-10.8C-65.5,-26.7,-56,-41.3,-43.3,-49.6C-30.6,-57.9,-14.8,-59.9,-0.5,-59.3C13.8,-58.7,26.1,-56.7,39.5,-48.6Z"
              transform="translate(200 200) scale(1.8)"
            />
          </svg>
        </motion.div>

        {/* Small accent shape - bottom right */}
        <motion.div
          className="absolute bottom-20 right-1/4 w-[350px] h-[350px]"
          animate={{
            y: [0, 12, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(200, 80%, 75%)" stopOpacity="0.1" />
                <stop offset="100%" stopColor="hsl(240, 60%, 80%)" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            <ellipse
              cx="200"
              cy="200"
              rx="150"
              ry="120"
              fill="url(#gradient3)"
            />
          </svg>
        </motion.div>

        {/* Curved wave at bottom */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-40"
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(217, 91%, 70%)" stopOpacity="0.05" />
                <stop offset="50%" stopColor="hsl(250, 60%, 75%)" stopOpacity="0.08" />
                <stop offset="100%" stopColor="hsl(217, 91%, 70%)" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              fill="url(#waveGradient)"
              d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
            />
          </svg>
        </motion.div>

        {/* Additional floating circles */}
        <motion.div
          className="absolute top-1/4 right-1/3 w-32 h-32 rounded-full bg-gradient-to-br from-blue-200/20 to-purple-200/10 blur-xl"
          animate={{
            y: [0, -15, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-24 h-24 rounded-full bg-gradient-to-br from-indigo-200/20 to-lavender-200/10 blur-xl"
          animate={{
            y: [0, 10, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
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
            <Button size="lg" className="text-lg px-8 py-6 shadow-elevated">
              Get a Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
            >
              View Services
            </Button>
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
