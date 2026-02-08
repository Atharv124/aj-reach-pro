import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Palette, 
  CreditCard, 
  FileText, 
  UtensilsCrossed, 
  Package, 
  Share2, 
  PartyPopper 
} from 'lucide-react';

const designServices = [
  {
    icon: Palette,
    title: 'Business Logo & Branding',
    description: 'Professional logo design and complete brand identity packages.',
  },
  {
    icon: CreditCard,
    title: 'Business Cards',
    description: 'Premium business card designs that make lasting impressions.',
  },
  {
    icon: FileText,
    title: 'Flyers & Brochures',
    description: 'Eye-catching flyers and informative brochures for your campaigns.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Menu Design',
    description: 'Appetizing menu layouts for restaurants and takeaways.',
  },
  {
    icon: Package,
    title: 'Packaging Design',
    description: 'Custom packaging that elevates your product presentation.',
  },
  {
    icon: Share2,
    title: 'Social Media Creatives',
    description: 'Engaging graphics optimized for all social platforms.',
  },
  {
    icon: PartyPopper,
    title: 'Event & Promotional Design',
    description: 'Banners, posters, and materials for events and promotions.',
  },
];

export function DesignSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Step 1
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Design
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional graphic design services to create stunning visuals that capture attention and communicate your brand message.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {designServices.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative bg-background rounded-2xl border border-border p-6 hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Connector Line to Next Section */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={isInView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="w-px h-20 bg-gradient-to-b from-primary/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
