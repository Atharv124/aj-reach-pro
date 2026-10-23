import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SizeTab {
  id: 'A5' | 'A4' | 'A3' | 'A2' | 'A1';
  label: string;
  description: string;
  dimensions: string;
  examples: { src: string; alt: string }[];
}

const leafletExamples = (size: string) => [
  { src: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=70&auto=format', alt: `${size} leaflet design` },
  { src: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=70&auto=format', alt: `${size} promotional leaflet` },
  { src: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=600&q=70&auto=format', alt: `${size} folded leaflet` },
];

const posterExamples = (size: string) => [
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70&auto=format', alt: `${size} poster design` },
  { src: 'https://images.unsplash.com/photo-1531750026848-8ada78f641c2?w=600&q=70&auto=format', alt: `${size} event poster` },
  { src: 'https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=600&q=70&auto=format', alt: `${size} display poster` },
];

const posterDescription = 'Bold, large-format poster designs that command attention — perfect for shop windows, walls, and high-impact advertising campaigns.';

const sizeTabs: SizeTab[] = [
  {
    id: 'A5',
    label: 'A5',
    description: 'Compact and cost-effective — the most popular leaflet size for door-to-door distribution and direct mail campaigns.',
    dimensions: '148 × 210 mm',
    examples: leafletExamples('A5'),
  },
  {
    id: 'A4',
    label: 'A4',
    description: 'Versatile and professional leaflets — ideal for menus, service lists, offers and detailed promotions, flat or folded.',
    dimensions: '210 × 297 mm',
    examples: leafletExamples('A4'),
  },
  {
    id: 'A3',
    label: 'A3',
    description: 'Our largest leaflet format — maximum space for menus, multi-offer layouts and folded campaigns that really stand out on the doormat.',
    dimensions: '297 × 420 mm',
    examples: leafletExamples('A3'),
  },
  {
    id: 'A2',
    label: 'A2',
    description: posterDescription,
    dimensions: '420 × 594 mm',
    examples: posterExamples('A2'),
  },
  {
    id: 'A1',
    label: 'A1',
    description: posterDescription,
    dimensions: '594 × 841 mm',
    examples: posterExamples('A1'),
  },
];

export function DesignServices() {
  const { ref, isInView } = useScrollAnimation();
  const [active, setActive] = useState<SizeTab['id']>('A5');
  const activeTab = sizeTabs.find((t) => t.id === active) ?? sizeTabs[0];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-background to-violet-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Creative Design
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Beautifully crafted designs across every standard print size — built to capture attention and convert.
          </p>
        </motion.div>

        {/* Size Tabs */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="inline-flex flex-wrap justify-center bg-violet-50 border border-violet-100 rounded-full p-1.5">
            {sizeTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  'px-5 sm:px-7 py-2.5 text-sm sm:text-base font-semibold rounded-full transition-all',
                  active === tab.id
                    ? 'bg-gradient-to-r from-primary to-violet-600 text-white shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto items-center">
          {/* Description (left) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${active}`}
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-6xl sm:text-7xl font-black bg-gradient-to-br from-primary to-violet-600 bg-clip-text text-transparent mb-3">
                {activeTab.label}
              </div>
              <p className="text-sm text-primary font-semibold mb-4 tracking-wide">
                {activeTab.dimensions}
              </p>
              <p className="text-foreground text-lg leading-relaxed mb-6">
                {activeTab.description}
              </p>
              <Link to="/contact">
                <Button size="lg" className="shadow-elevated">
                  Request a Design Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Examples (right) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`examples-${active}`}
              className="lg:col-span-3 grid grid-cols-3 gap-3 sm:gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab.examples.map((ex, i) => (
                <motion.div
                  key={ex.src}
                  className={cn(
                    'relative overflow-hidden rounded-xl border border-violet-100 shadow-soft bg-white',
                    i === 0 ? 'aspect-[3/4] col-span-2 row-span-2' : 'aspect-[3/4]'
                  )}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <img
                    src={ex.src}
                    alt={ex.alt}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
