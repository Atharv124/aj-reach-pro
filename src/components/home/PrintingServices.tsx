import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import leafletsImg from '@/assets/print-leaflets.jpg';
import cardsImg from '@/assets/print-cards.jpg';
import postersImg from '@/assets/print-posters.jpg';
import menusImg from '@/assets/print-menus.jpg';
import BorderGlow from '@/components/ui/BorderGlow';
import { cn } from '@/lib/utils';

const features = [
  'Full-colour printing on 90gsm, 130gsm, 170gsm & 250gsm paper',
  'Sizes from A6 up to A3, plus A2 & A1 posters',
  'Quantities from 5,000 to 100,000+',
  'Matte or gloss finishes',
  'Half, tri, Z, roll & W folding options',
  'Fast turnaround — printed today',
];

const products = [
  { id: 'leaflets', label: 'Leaflets', img: leafletsImg, alt: 'Premium printed leaflets' },
  { id: 'cards', label: 'Business Cards', img: cardsImg, alt: 'Premium printed business cards' },
  { id: 'posters', label: 'Posters', img: postersImg, alt: 'Premium printed posters' },
  { id: 'menus', label: 'Menus', img: menusImg, alt: 'Premium printed menus' },
];

export function PrintingServices() {
  const { ref, isInView } = useScrollAnimation();
  const [active, setActive] = useState(products[0].id);
  const current = products.find((p) => p.id === active) ?? products[0];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-violet-50/40 to-purple-50/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Premium Quality
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              High-Quality Printing Services
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Crisp, full-colour printing on various paper weights — 90gsm, 130gsm, 170gsm and 250gsm. Choose your size, finish and folding options, with quality-checked print runs and fast turnaround.
            </p>

            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button size="lg" className="text-lg px-8 shadow-elevated">
                  Get a Printing Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Image with product tabs */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 30, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Product tabs */}
            <div className="flex flex-wrap gap-2 mb-5 justify-center lg:justify-start">
              {products.map((p) => {
                const isActive = p.id === active;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActive(p.id)}
                    className={cn(
                      'px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300',
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary shadow-elevated'
                        : 'bg-background/80 text-foreground border-border hover:border-primary/40 hover:text-primary'
                    )}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <BorderGlow
              borderRadius={16}
              glowRadius={28}
              glowIntensity={1}
              rotationDuration={6}
              edgeProximity={100}
              colors={['#a855f7', '#c084fc', '#7c3aed']}
              className="w-full"
            >
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.img}
                    alt={current.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-[filter,transform] duration-700 ease-out md:grayscale-[100%] md:saturate-[0.2] md:brightness-95 md:group-hover:grayscale-0 md:group-hover:saturate-100 md:group-hover:brightness-100 md:group-hover:scale-[1.03]"
                    loading="lazy"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-0" />
              </div>
            </BorderGlow>

            {/* Decorative floating accent */}
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-300/30 rounded-full blur-2xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
