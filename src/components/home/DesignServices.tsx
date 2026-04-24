import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { CreditCard, FileText, Image, BookOpen, LucideIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    icon: CreditCard,
    title: 'Business Cards',
    description: 'Premium, tactile business cards that make a lasting first impression.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1600&q=80',
  },
  {
    icon: FileText,
    title: 'Flyers & Brochures',
    description: 'Eye-catching flyers and brochures designed to convert readers into customers.',
    image: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=1600&q=80',
  },
  {
    icon: Image,
    title: 'Posters & Banners',
    description: 'Bold, large-format prints that command attention wherever they go.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  },
  {
    icon: BookOpen,
    title: 'Menu Design',
    description: 'Beautifully crafted menus that elevate your brand and tempt your guests.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&q=80',
  },
];

interface StickyCardProps {
  service: Service;
  index: number;
  total: number;
}

function StickyCard({ service, index, total }: StickyCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Cards beneath shrink slightly and darken as the next card covers them.
  // Last card doesn't need to shrink (nothing covers it).
  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.92]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : 0.5]);

  const Icon = service.icon;

  // Each card sticks at the top, slightly offset so the stack edge is visible
  const topOffset = `${index * 1.5}rem`;

  return (
    <div
      ref={ref}
      className="sticky h-[70vh] sm:h-[75vh] w-full px-4 sm:px-6 lg:px-8"
      style={{ top: topOffset }}
    >
      <motion.div
        style={{ scale }}
        className="relative w-full h-[calc(70vh-2rem)] sm:h-[calc(75vh-3rem)] overflow-hidden rounded-[28px] sm:rounded-[40px] shadow-2xl origin-top"
      >
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

        {/* Dark overlay that intensifies as next card covers this one */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black pointer-events-none"
        />

        <div className="relative z-10 flex flex-col justify-end h-full p-8 sm:p-12 lg:p-16 text-white">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-white/70 text-sm font-mono">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="h-px flex-1 bg-white/20 max-w-[120px]" />
          </div>
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-5 border border-white/25">
            <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h3
            className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 max-w-3xl"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}
          >
            {service.title}
          </h3>
          <p
            className="text-white/90 text-base sm:text-lg lg:text-xl max-w-2xl"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
          >
            {service.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function DesignServices() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="bg-gradient-to-b from-background to-violet-50/30">
      <div className="container mx-auto px-4 pt-20 pb-12">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Creative Design
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From concept to creation, we design materials that capture your brand's essence and connect with your audience.
          </p>
        </motion.div>
      </div>

      {/* Sticky stacking cards */}
      <div className="relative">
        {services.map((service, i) => (
          <StickyCard key={service.title} service={service} index={i} total={services.length} />
        ))}
      </div>

      {/* Spacer so the last card releases cleanly */}
      <div className="h-24" />

      <div className="container mx-auto px-4 pb-20 text-center">
        <Link to="/printing">
          <Button size="lg" className="text-lg px-8 shadow-elevated">
            Know More About Design & Printing
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
