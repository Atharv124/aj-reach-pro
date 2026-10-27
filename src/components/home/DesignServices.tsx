import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import postersImg from '@/assets/print-posters.jpg';
import a5Mosque from '@/assets/a5-sample-mosque.jpg.asset.json';
import a5CarpetsFront from '@/assets/a5-sample-carpets-front.jpg.asset.json';
import a5Tyres from '@/assets/a5-sample-tyres.jpg.asset.json';
import a5CarpetsBack from '@/assets/a5-sample-carpets-back.jpg.asset.json';
import a4PharmacyFront from '@/assets/a4-pharmacy-front.webp.asset.json';
import a4PharmacyBack from '@/assets/a4-pharmacy-back.png.asset.json';
import a4FurnitureFront from '@/assets/a4-furniture-front.webp.asset.json';
import a4FurnitureBack from '@/assets/a4-furniture-back.webp.asset.json';
import a4RightCarpets1 from '@/assets/a4-right-carpets-1.jpg.asset.json';
import a4RightCarpets2 from '@/assets/a4-right-carpets-2.jpg.asset.json';
import a4LancashireFloors1 from '@/assets/a4-lancashire-floors-1.jpg.asset.json';
import a4LancashireFloors2 from '@/assets/a4-lancashire-floors-2.jpg.asset.json';
import a4Takeaway1 from '@/assets/a4-takeaway-1.jpg.asset.json';
import a4Takeaway2 from '@/assets/a4-takeaway-2.jpg.asset.json';
import extendedAudley1 from '@/assets/a4-extended-audley_1.webp.asset.json';
import extendedAudley2 from '@/assets/a4-extended-audley_2.webp.asset.json';
import extendedFoodies1 from '@/assets/a4-extended-foodies_a4_ex_1.webp.asset.json';
import extendedFoodies2 from '@/assets/a4-extended-foodies_a4_ex_2.webp.asset.json';
import extendedDixyland1 from '@/assets/a4-extended-dixyland_a4_ex_1.webp.asset.json';
import extendedDixyland2 from '@/assets/a4-extended-dixyland_a4_ex_2.webp.asset.json';
import extendedChesters1 from '@/assets/a4-extended-chesters_a4_ex_1.webp.asset.json';
import extendedChesters2 from '@/assets/a4-extended-chesters_a4_ex_2.webp.asset.json';
import a3Grovebite1 from '@/assets/a3-grovebite-1.jpg.asset.json';
import a3Grovebite2 from '@/assets/a3-grovebite-2.jpg.asset.json';
import a3Eddys1 from '@/assets/a3-eddys-1.webp.asset.json';
import a3Eddys2 from '@/assets/a3-eddys-2.jpg.asset.json';
import a3CubeBury1 from '@/assets/a3-cube-bury-1.webp.asset.json';
import a3CubeBury2 from '@/assets/a3-cube-bury-2.webp.asset.json';
import a3Amigos1 from '@/assets/a3-amigos-1.jpg.asset.json';
import a3Amigos2 from '@/assets/a3-amigos-2.jpg.asset.json';
import a3Frankies from '@/assets/a3-frankies-2.jpg.asset.json';
import a3Jamies1 from '@/assets/a3-jamies-1.webp.asset.json';
import a3Jamies2 from '@/assets/a3-jamies-2.webp.asset.json';
import a3Yummy1 from '@/assets/a3-yummy-1.webp.asset.json';
import a3Yummy2 from '@/assets/a3-yummy-2.webp.asset.json';
import a3Xeenaz1 from '@/assets/a3-xeenaz-1.webp.asset.json';
import a3Xeenaz2 from '@/assets/a3-xeenaz-2.webp.asset.json';
import a3Krunchys1 from '@/assets/a3-krunchys-1.webp.asset.json';
import a3Krunchys2 from '@/assets/a3-krunchys-2.webp.asset.json';
import a3Chesters2 from '@/assets/a3-chesters-2.webp.asset.json';

interface SizeTab {
  id: 'A5' | 'A4' | 'A4 Extended' | 'A3' | 'A2' | 'A1';
  label: string;
  description: string;
  dimensions: string;
  examples: { src: string; alt: string }[];
  exampleLayout?: 'portrait' | 'wide' | 'landscape' | 'single';
}

const posterExamples = (size: string) => [
  { src: postersImg, alt: `Large-format posters — ${size} design format` },
];

const posterDescription = 'Bold, large-format poster designs that command attention — perfect for shop windows, walls, and high-impact advertising campaigns.';

const sizeTabs: SizeTab[] = [
  {
    id: 'A5',
    label: 'A5',
    description: 'Compact and cost-effective — the most popular leaflet size for door-to-door distribution and direct mail campaigns.',
    dimensions: '148 × 210 mm',
    examples: [
      { src: a5CarpetsFront.url, alt: 'A5 leaflet design example — MA Carpets & Flooring front' },
      { src: a5Tyres.url, alt: 'A5 leaflet design example — BMT Tyres' },
      { src: a5CarpetsBack.url, alt: 'A5 leaflet design example — MA Carpets & Flooring back' },
      { src: a5Mosque.url, alt: 'A5 leaflet design example — Clitheroe Mosque Open Day' },
    ],
  },
  {
    id: 'A4',
    label: 'A4',
    description: 'Versatile and professional leaflets — ideal for menus, service lists, offers and detailed promotions, flat or folded.',
    dimensions: '210 × 297 mm',
    examples: [
      { src: a4PharmacyFront.url, alt: 'A4 leaflet design example — Wigan Road Pharmacy front' },
      { src: a4PharmacyBack.url, alt: 'A4 leaflet design example — Wigan Road Pharmacy back' },
      { src: a4FurnitureFront.url, alt: 'A4 leaflet design example — Furniture Delight Ltd front' },
      { src: a4FurnitureBack.url, alt: 'A4 leaflet design example — Furniture Delight Ltd back' },
      { src: a4RightCarpets1.url, alt: 'A4 leaflet design example — Right Carpets & Wood Floors page 1' },
      { src: a4RightCarpets2.url, alt: 'A4 leaflet design example — Right Carpets & Wood Floors page 2' },
      { src: a4LancashireFloors1.url, alt: 'A4 leaflet design example — Lancashire Floors front' },
      { src: a4LancashireFloors2.url, alt: 'A4 leaflet design example — Lancashire Floors back' },
      { src: a4Takeaway1.url, alt: 'A4 leaflet design example — takeaway special offers page 1' },
      { src: a4Takeaway2.url, alt: 'A4 leaflet design example — takeaway special offers page 2' },
    ],
  },
  {
    id: 'A4 Extended',
    label: 'A4 Extended',
    description: 'Extended leaflet designs with room for full menus, special offers and detailed service lists across multiple fold panels.',
    dimensions: '',
    examples: [
      { src: extendedAudley1.url, alt: 'A4 Extended menu design — Naafiah Audley outer panels' },
      { src: extendedAudley2.url, alt: 'A4 Extended menu design — Naafiah Audley inner panels' },
      { src: extendedFoodies1.url, alt: 'A4 Extended menu design — Foodie’s Paradise outer panels' },
      { src: extendedFoodies2.url, alt: 'A4 Extended menu design — Foodie’s Paradise inner panels' },
      { src: extendedDixyland1.url, alt: 'A4 Extended menu design — Dixyland outer panels' },
      { src: extendedDixyland2.url, alt: 'A4 Extended menu design — Dixyland inner panels' },
      { src: extendedChesters1.url, alt: 'A4 Extended menu design — Chesters outer panels' },
      { src: extendedChesters2.url, alt: 'A4 Extended menu design — Chesters inner panels' },
    ],
    exampleLayout: 'wide',
  },
  {
    id: 'A3',
    label: 'A3',
    description: 'Our largest leaflet format — maximum space for menus, multi-offer layouts and folded campaigns that really stand out on the doormat.',
    dimensions: '297 × 420 mm',
    examples: [
      { src: a3Grovebite1.url, alt: 'A3 leaflet design example — Grovebite Chicken Pizza Kebabs outer panels' },
      { src: a3Grovebite2.url, alt: 'A3 leaflet design example — Grovebite Chicken Pizza Kebabs inner panels' },
      { src: a3Eddys1.url, alt: 'A3 leaflet design example — Eddy’s Chicken & Pizza outer panels' },
      { src: a3Eddys2.url, alt: 'A3 leaflet design example — Eddy’s Chicken & Pizza kebab menu panels' },
      { src: a3CubeBury1.url, alt: 'A3 leaflet design example — Cube Desserts Bury outer panels' },
      { src: a3CubeBury2.url, alt: 'A3 leaflet design example — Cube Desserts Bury inner panels' },
      { src: a3Amigos1.url, alt: 'A3 leaflet design example — Amigos Chorley outer panels' },
      { src: a3Amigos2.url, alt: 'A3 leaflet design example — Amigos Chorley menu panels' },
      { src: a3Frankies.url, alt: 'A3 leaflet design example — Frankies meal deals panels' },
      { src: a3Jamies1.url, alt: 'A3 leaflet design example — Jamie’s Leigh cover panel' },
      { src: a3Jamies2.url, alt: 'A3 leaflet design example — Jamie’s Leigh menu panels' },
      { src: a3Yummy1.url, alt: 'A3 leaflet design example — Yummy Yummy Italia cover panel' },
      { src: a3Yummy2.url, alt: 'A3 leaflet design example — Yummy Yummy Italia menu panels' },
      { src: a3Xeenaz1.url, alt: 'A3 leaflet design example — Xeenaz Kebab and Pizza cover panel' },
      { src: a3Xeenaz2.url, alt: 'A3 leaflet design example — Xeenaz Kebab and Pizza menu panels' },
      { src: a3Krunchys1.url, alt: 'A3 leaflet design example — Krunchy’s pizza menu panels' },
      { src: a3Krunchys2.url, alt: 'A3 leaflet design example — Krunchy’s burger and bucket panels' },
      { src: a3Chesters2.url, alt: 'A3 leaflet design example — Chesters full menu panels' },
    ],
    exampleLayout: 'landscape',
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
  const exampleLayout =
    activeTab.exampleLayout ?? (activeTab.examples.length > 1 ? 'portrait' : 'single');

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
              <div className={cn('font-black bg-gradient-to-br from-primary to-violet-600 bg-clip-text text-transparent mb-3', active === 'A4 Extended' ? 'text-4xl sm:text-5xl' : 'text-6xl sm:text-7xl')}>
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
              className="lg:col-span-3 flex flex-wrap justify-center gap-3 sm:gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab.examples.map((ex) => (
                <motion.div
                  key={ex.src}
                  className={cn(
                    'relative overflow-hidden rounded-xl border border-border shadow-soft bg-card',
                    exampleLayout === 'single'
                      ? 'aspect-[4/3] w-full'
                      : exampleLayout === 'wide'
                      ? 'aspect-[25/12] w-full sm:w-[calc(50%-0.5rem)]'
                      : exampleLayout === 'landscape'
                      ? 'aspect-[420/297] w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.667rem)]'
                      : 'aspect-[148/210] w-[calc(50%-0.375rem)] sm:w-[calc(25%-0.75rem)]'
                  )}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <img
                    src={ex.src}
                    alt={ex.alt}
                    className={cn(
                      'absolute inset-0 w-full h-full',
                      exampleLayout === 'single' ? 'object-contain' : 'object-cover'
                    )}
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
