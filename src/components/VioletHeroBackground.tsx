import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { HeroScene } from '@/components/Visuals';

interface VioletHeroBackgroundProps {
  showWaves?: boolean;
  showPins?: boolean;
  compact?: boolean;
  /** Illustrated backdrop; replaces the plain grid. */
  scene?: 'street-map' | 'leaflet-sheets';
}

export function VioletHeroBackground({ showWaves = true, showPins = false, compact = false, scene }: VioletHeroBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {scene && <HeroScene name={scene} />}
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60" />

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute top-10 right-[15%] w-56 h-56 rounded-full bg-gradient-to-br from-purple-300/30 to-violet-400/20 blur-3xl"
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 left-[10%] w-40 h-40 rounded-full bg-gradient-to-br from-blue-200/30 to-purple-300/20 blur-3xl"
        animate={{
          y: [0, 15, 0],
          x: [0, -10, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      {!compact && (
        <motion.div
          className="absolute bottom-[30%] right-[25%] w-32 h-32 rounded-full bg-gradient-to-br from-violet-300/25 to-indigo-400/15 blur-2xl"
          animate={{ y: [0, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      )}

      {/* Floating location pins */}
      {showPins && [
        { top: '30%', left: '8%', delay: 0 },
        { top: '50%', right: '10%', delay: 1 },
      ].map((pin, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20"
          style={{ top: pin.top, left: (pin as any).left, right: (pin as any).right }}
          animate={{ y: [0, -12, 0], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 4, delay: pin.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <MapPin className="w-8 h-8" />
        </motion.div>
      ))}

      {/* Subtle grid pattern */}
      {!scene && <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />}

      {/* Wave at bottom */}
      {showWaves && (
        <motion.div
          className="absolute -bottom-4 left-0 right-0 h-[40%]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <svg viewBox="0 0 1440 400" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="subWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(270, 80%, 75%)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(230, 80%, 60%)" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,250 C200,150 400,350 700,250 C1000,150 1200,300 1440,250 L1440,400 L0,400 Z"
              fill="url(#subWaveGrad)"
              animate={{
                d: [
                  "M0,250 C200,150 400,350 700,250 C1000,150 1200,300 1440,250 L1440,400 L0,400 Z",
                  "M0,270 C200,200 400,300 700,230 C1000,160 1200,320 1440,270 L1440,400 L0,400 Z",
                  "M0,250 C200,150 400,350 700,250 C1000,150 1200,300 1440,250 L1440,400 L0,400 Z",
                ],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      )}
    </div>
  );
}

export function VioletSectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`relative h-16 ${flip ? 'rotate-180' : ''}`}>
      <svg viewBox="0 0 1440 80" className="w-full h-full fill-background" preserveAspectRatio="none">
        <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </div>
  );
}
