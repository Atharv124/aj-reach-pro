import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import leafletsImg from '@/assets/print-leaflets.jpg';
import cardsImg from '@/assets/print-cards.jpg';
import postersImg from '@/assets/print-posters.jpg';
import menusImg from '@/assets/print-menus.jpg';

const features = [
  'Full-colour printing on premium paper',
  'Multiple sizes available (A5, A4, A3 and more)',
  'Matte or gloss finishes',
  'Bulk quantities at competitive prices',
  'Fast turnaround times',
  'Folding options available',
];

interface PrintCategory {
  id: string;
  label: string;
  image: string;
  blurb: string;
}

const categories: PrintCategory[] = [
  { id: 'leaflets', label: 'Leaflets', image: leafletsImg, blurb: 'High-impact A5/A4 leaflets ready for door-to-door distribution.' },
  { id: 'cards', label: 'Business Cards', image: cardsImg, blurb: 'Premium tactile cards that make a lasting first impression.' },
  { id: 'posters', label: 'Posters', image: postersImg, blurb: 'Bold A3 and large-format posters that command attention.' },
  { id: 'menus', label: 'Menus', image: menusImg, blurb: 'Beautifully crafted menus that elevate your brand.' },
];

export function PrintingServices() {
  const { ref, isInView } = useScrollAnimation();
  const [active, setActive] = useState(categories[0].id);
  const activeCat = categories.find((c) => c.id === active)!;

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
              We handle design, print, and distribution together — ensuring consistency and quality control at every step. Quantities from 500 to 100,000+ available with fast turnaround.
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

            <Link to="/printing">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button size="lg" className="text-lg px-8 shadow-elevated">
                  Know More About Printing
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Tabbed Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full"
          >
            {/* Single-line tab nav */}
            <div className="flex items-center gap-1 sm:gap-2 mb-4 overflow-x-auto scrollbar-hide -mx-1 px-1 pb-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={cn(
                    'whitespace-nowrap px-4 sm:px-5 py-2 text-sm font-semibold rounded-full transition-all border',
                    active === cat.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-soft'
                      : 'bg-white text-muted-foreground border-violet-100 hover:border-primary/40 hover:text-foreground'
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Image swap */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-violet-100 shadow-elevated bg-white">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeCat.id}
                  src={activeCat.image}
                  alt={activeCat.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
                <h3 className="text-white text-xl font-bold mb-1">{activeCat.label}</h3>
                <p className="text-white/85 text-sm">{activeCat.blurb}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
