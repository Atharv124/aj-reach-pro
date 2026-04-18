import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { CreditCard, FileText, Image, BookOpen } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '@/components/ui/ScrollStack';

const services = [
  {
    icon: CreditCard,
    title: 'Business Cards',
    description: 'Premium, tactile business cards that make a lasting first impression.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=80',
  },
  {
    icon: FileText,
    title: 'Flyers & Brochures',
    description: 'Eye-catching flyers and brochures designed to convert readers into customers.',
    image: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=1200&q=80',
  },
  {
    icon: Image,
    title: 'Posters & Banners',
    description: 'Bold, large-format prints that command attention wherever they go.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
  },
  {
    icon: BookOpen,
    title: 'Menu Design',
    description: 'Beautifully crafted menus that elevate your brand and tempt your guests.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80',
  },
];

export function DesignServices() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-background to-violet-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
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

        <div className="max-w-4xl mx-auto">
          <ScrollStack
            useWindowScroll
            itemDistance={60}
            itemScale={0.03}
            itemStackDistance={20}
            baseScale={0.9}
            stackPosition="25%"
            scaleEndPosition="15%"
          >
            {services.map((service) => (
              <ScrollStackItem key={service.title}>
                <div className="relative w-full h-full overflow-hidden rounded-[32px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                  <div className="relative z-10 flex flex-col justify-end h-full p-8 sm:p-10 text-white">
                    <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-4 border border-white/30">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>{service.title}</h3>
                    <p className="text-white/90 text-base sm:text-lg max-w-xl" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.4)' }}>{service.description}</p>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
