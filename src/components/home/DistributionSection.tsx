import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  MapPin, 
  Target, 
  Users, 
  CheckCircle2,
  Truck,
  ClipboardCheck
} from 'lucide-react';

const distributionFeatures = [
  {
    icon: Truck,
    title: 'Door-to-Door Delivery',
    description: 'Professional hand delivery to residential and business addresses across your target areas.',
  },
  {
    icon: Target,
    title: 'Area & Postcode Targeting',
    description: 'Precision targeting by specific postcodes, streets, or demographic areas.',
  },
  {
    icon: Users,
    title: 'Managed Distribution Teams',
    description: 'Experienced, reliable distribution teams ensuring consistent quality delivery.',
  },
  {
    icon: ClipboardCheck,
    title: 'Reliable Execution',
    description: 'GPS tracking and photo evidence for complete transparency and accountability.',
  },
];

export function DistributionSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Step 3
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Distribution
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Reliable door-to-door leaflet delivery with precision targeting to reach your ideal customers.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {distributionFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative bg-background rounded-2xl border border-border p-8 hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Summary Banner */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-primary/5 rounded-2xl border border-primary/20 p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">
                Complete End-to-End Service
              </h3>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              From initial design concept to final delivery at your customers' doors — 
              we handle everything so you can focus on your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {['Design', 'Print', 'Deliver'].map((step, index) => (
                <motion.div
                  key={step}
                  className="flex items-center gap-2 text-primary font-medium"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {step}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
