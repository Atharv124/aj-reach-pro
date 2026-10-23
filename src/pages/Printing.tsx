import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Palette, Printer, Package, Sparkles, CreditCard, FileText, Image, Calendar, Share2, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import { cn } from '@/lib/utils';
import { ChromaGrid } from '@/components/ui/ChromaGrid';
import { DesignServices as SizeDesignServices } from '@/components/home/DesignServices';
import { PrintingServices } from '@/components/home/PrintingServices';
import { InstantQuote } from '@/components/printing/InstantQuote';

type DesignService = {
  id: string;
  icon: typeof Sparkles;
  title: string;
  images: { src: string; alt: string }[];
};

const designServices: DesignService[] = [
  {
    id: 'logo',
    icon: Sparkles,
    title: 'Logo & Branding',
    images: [
      { src: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=600&q=70&auto=format', alt: 'Logo design 1' },
      { src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=70&auto=format', alt: 'Logo design 2' },
      { src: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&q=70&auto=format', alt: 'Logo design 3' },
      { src: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=70&auto=format', alt: 'Logo design 4' },
    ],
  },
  {
    id: 'cards',
    icon: CreditCard,
    title: 'Business Cards',
    images: [
      { src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=70&auto=format', alt: 'Business card 1' },
      { src: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&q=70&auto=format', alt: 'Business card 2' },
      { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=70&auto=format', alt: 'Business card 3' },
      { src: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600&q=70&auto=format', alt: 'Business card 4' },
    ],
  },
  {
    id: 'flyers',
    icon: FileText,
    title: 'Flyers & Brochures',
    images: [
      { src: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=600&q=70&auto=format', alt: 'Flyer 1' },
      { src: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=70&auto=format', alt: 'Flyer 2' },
      { src: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=70&auto=format', alt: 'Brochure 1' },
      { src: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=70&auto=format', alt: 'Brochure 2' },
    ],
  },
  {
    id: 'posters',
    icon: Image,
    title: 'Posters & Banners',
    images: [
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70&auto=format', alt: 'Poster 1' },
      { src: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&q=70&auto=format', alt: 'Poster 2' },
      { src: 'https://images.unsplash.com/photo-1531750026848-8ada78f641c2?w=600&q=70&auto=format', alt: 'Poster 3' },
      { src: 'https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=600&q=70&auto=format', alt: 'Banner' },
    ],
  },
  {
    id: 'menus',
    icon: Calendar,
    title: 'Menu Design',
    images: [
      { src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=70&auto=format', alt: 'Menu 1' },
      { src: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=600&q=70&auto=format', alt: 'Menu 2' },
      { src: 'https://images.unsplash.com/photo-1551218372-a8789b81b253?w=600&q=70&auto=format', alt: 'Menu 3' },
      { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=70&auto=format', alt: 'Menu 4' },
    ],
  },
  {
    id: 'social',
    icon: Share2,
    title: 'Social Media Creatives',
    images: [
      { src: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&q=70&auto=format', alt: 'Social 1' },
      { src: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=70&auto=format', alt: 'Social 2' },
      { src: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=70&auto=format', alt: 'Social 3' },
      { src: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=70&auto=format', alt: 'Social 4' },
    ],
  },
  {
    id: 'event',
    icon: Gift,
    title: 'Event & Promotional',
    images: [
      { src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=70&auto=format', alt: 'Event 1' },
      { src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=70&auto=format', alt: 'Event 2' },
      { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=70&auto=format', alt: 'Promo 1' },
      { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=70&auto=format', alt: 'Promo 2' },
    ],
  },
  {
    id: 'packaging',
    icon: Package,
    title: 'Packaging Design',
    images: [
      { src: 'https://images.unsplash.com/photo-1605732562742-3023a888e56e?w=600&q=70&auto=format', alt: 'Packaging 1' },
      { src: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=70&auto=format', alt: 'Packaging 2' },
      { src: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&q=70&auto=format', alt: 'Packaging 3' },
      { src: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&q=70&auto=format', alt: 'Packaging 4' },
    ],
  },
];

const printFeatures = [
  'Full-colour printing on various paper weights — 90gsm, 130gsm, 170gsm & 250gsm',
  'Sizes from A6 up to A3, plus A2 & A1 posters',
  'Quantities from 5,000 to 100,000+',
  'Matte or gloss finishes',
  'Half, tri, Z, roll & W folding options',
  'Fast turnaround — printed today',
];

const printSizes = ['A6', 'A5', 'A4', 'A4 Extended', 'A3'];

function PrintingHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
      <VioletHeroBackground compact />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft border border-primary/10">
            <Printer className="w-4 h-4" />
            Get Your Leaflets Printed Today
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Professional Leaflet{' '}
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Design & Printing</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Print runs from 5,000 to 100,000+
            <span className="block">Available in A6, A5, A4, A4 Extended and A3.</span>
            <span className="block">High-quality finishes with fast turnaround.</span>
          </p>

          {/* Sizes pill strip */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {printSizes.map((size) => (
              <span
                key={size}
                className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-primary/15 text-sm font-semibold text-primary shadow-soft"
              >
                {size}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="text-lg px-8 shadow-elevated"
                onClick={() => document.getElementById('instant-quote')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get a Free Quote
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-background" preserveAspectRatio="none">
          <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}

function DesignServices() {
  const { ref, isInView } = useScrollAnimation();
  const [activeId, setActiveId] = useState<string>(designServices[0].id);
  const active = designServices.find((s) => s.id === activeId) ?? designServices[0];

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Graphic Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From concept to creation, we design visuals that speak your brand's language.
          </p>
        </motion.div>

        {/* Pill tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 max-w-5xl mx-auto">
          {designServices.map((service) => {
            const isActive = service.id === activeId;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => setActiveId(service.id)}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm sm:text-base font-semibold border transition-all duration-300',
                  isActive
                    ? 'bg-gradient-to-r from-primary to-violet-600 text-white border-transparent shadow-elevated'
                    : 'bg-white text-foreground border-border hover:border-primary/40 hover:text-primary'
                )}
              >
                <Icon className="w-4 h-4" />
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Image grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {active.images.map((img, i) => (
              <motion.div
                key={img.src + i}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function PrintingOverview() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-violet-50/50 to-purple-50/30 relative overflow-hidden">
      <motion.div
        className="absolute bottom-10 left-[5%] w-40 h-40 rounded-full bg-gradient-to-br from-purple-200/20 to-violet-300/10 blur-3xl"
        animate={{ y: [0, 10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/10">
              <Printer className="w-4 h-4" />
              Quality Printing
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              High-Quality Printing Services
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Crisp, vibrant full-colour printing on the paper weight that suits your campaign — from lightweight 90gsm leaflets to premium 250gsm card. Every run is quality-checked before it leaves us.
            </p>

            <ul className="space-y-4 mb-8">
              {printFeatures.map((feature, index) => (
                <motion.li
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary/10 to-violet-200 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Button size="lg" className="text-lg px-8" asChild>
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-3xl p-2 sm:p-4 min-h-[520px] flex items-center justify-center">
              <ChromaGrid
                radius={260}
                columns={2}
                items={[
                  {
                    title: 'Leaflets',
                    icon: <FileText className="w-7 h-7" />,
                    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=70&auto=format',
                    borderColor: '#8B5CF6',
                    gradient: 'linear-gradient(145deg, #8B5CF6, #1a1033)',
                  },
                  {
                    title: 'Cards',
                    icon: <CreditCard className="w-7 h-7" />,
                    image: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&q=70&auto=format',
                    borderColor: '#A855F7',
                    gradient: 'linear-gradient(180deg, #A855F7, #1a1033)',
                  },
                  {
                    title: 'Posters',
                    icon: <Image className="w-7 h-7" />,
                    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=70&auto=format',
                    borderColor: '#7C3AED',
                    gradient: 'linear-gradient(210deg, #7C3AED, #1a1033)',
                  },
                  {
                    title: 'Menus',
                    icon: <Calendar className="w-7 h-7" />,
                    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=70&auto=format',
                    borderColor: '#9333EA',
                    gradient: 'linear-gradient(225deg, #9333EA, #1a1033)',
                  },
                ]}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Printing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="overflow-x-clip">
        <PrintingHero />
        <InstantQuote />
        <SizeDesignServices />
        <DesignServices />
        <PrintingServices />
        <PrintingOverview />
      </main>
      <Footer />
    </div>
  );
};

export default Printing;
