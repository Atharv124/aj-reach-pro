import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50">
      {/* Animated Wave Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60" />
        
        {/* Primary flowing wave */}
        <motion.div
          className="absolute -bottom-20 left-0 right-0 h-[60%]"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <svg
            viewBox="0 0 1440 600"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(270, 80%, 75%)" stopOpacity="0.6" />
                <stop offset="50%" stopColor="hsl(250, 85%, 65%)" stopOpacity="0.7" />
                <stop offset="100%" stopColor="hsl(230, 80%, 60%)" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(280, 70%, 80%)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="hsl(250, 75%, 70%)" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            
            {/* Back wave */}
            <motion.path
              d="M0,300 C150,200 350,400 600,300 C850,200 1050,350 1200,280 C1350,210 1400,350 1440,300 L1440,600 L0,600 Z"
              fill="url(#waveGradient2)"
              animate={{
                d: [
                  "M0,300 C150,200 350,400 600,300 C850,200 1050,350 1200,280 C1350,210 1400,350 1440,300 L1440,600 L0,600 Z",
                  "M0,320 C150,250 350,350 600,280 C850,210 1050,380 1200,300 C1350,220 1400,320 1440,280 L1440,600 L0,600 Z",
                  "M0,300 C150,200 350,400 600,300 C850,200 1050,350 1200,280 C1350,210 1400,350 1440,300 L1440,600 L0,600 Z",
                ],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Front wave */}
            <motion.path
              d="M0,350 C200,250 400,450 700,350 C1000,250 1150,400 1300,320 C1380,280 1420,380 1440,350 L1440,600 L0,600 Z"
              fill="url(#waveGradient1)"
              animate={{
                d: [
                  "M0,350 C200,250 400,450 700,350 C1000,250 1150,400 1300,320 C1380,280 1420,380 1440,350 L1440,600 L0,600 Z",
                  "M0,380 C200,300 400,400 700,320 C1000,240 1150,420 1300,360 C1380,300 1420,350 1440,320 L1440,600 L0,600 Z",
                  "M0,350 C200,250 400,450 700,350 C1000,250 1150,400 1300,320 C1380,280 1420,380 1440,350 L1440,600 L0,600 Z",
                ],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Accent line */}
            <motion.path
              d="M0,340 C200,240 400,440 700,340 C1000,240 1150,390 1300,310 C1380,270 1420,370 1440,340"
              fill="none"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="2"
              animate={{
                d: [
                  "M0,340 C200,240 400,440 700,340 C1000,240 1150,390 1300,310 C1380,270 1420,370 1440,340",
                  "M0,370 C200,290 400,390 700,310 C1000,230 1150,410 1300,350 C1380,290 1420,340 1440,310",
                  "M0,340 C200,240 400,440 700,340 C1000,240 1150,390 1300,310 C1380,270 1420,370 1440,340",
                ],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
        </motion.div>

        {/* Floating gradient orbs */}
        <motion.div
          className="absolute top-20 right-[15%] w-72 h-72 rounded-full bg-gradient-to-br from-purple-300/30 to-violet-400/20 blur-3xl"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute top-40 left-[10%] w-56 h-56 rounded-full bg-gradient-to-br from-blue-200/30 to-purple-300/20 blur-3xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -15, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        
        <motion.div
          className="absolute bottom-[40%] right-[25%] w-40 h-40 rounded-full bg-gradient-to-br from-violet-300/25 to-indigo-400/15 blur-2xl"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Floating location pins */}
        {[
          { top: '25%', left: '12%', delay: 0 },
          { top: '55%', left: '6%', delay: 0.5 },
          { top: '30%', right: '18%', delay: 1 },
          { top: '60%', right: '12%', delay: 1.5 },
        ].map((pin, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/25"
            style={{ top: pin.top, left: pin.left, right: pin.right }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              delay: pin.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <MapPin className="w-10 h-10" />
          </motion.div>
        ))}

        {/* Subtle grid pattern */}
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
            <span className="inline-block px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm text-primary text-sm font-medium mb-6 shadow-soft border border-primary/10">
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
            <span className="text-primary bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Want Results</span>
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
              <Button size="lg" className="text-lg px-8 py-6 shadow-elevated" asChild>
                <Link to="/contact">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-white/70 backdrop-blur-sm hover:bg-white"
                asChild
              >
                <Link to="/distribution">
                  View Services
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curve transition */}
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
