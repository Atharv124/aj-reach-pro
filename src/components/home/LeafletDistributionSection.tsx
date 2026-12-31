import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { MapPin, Target, Users, ClipboardCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhoneMap, visual } from '@/components/Visuals';

const benefits = [
  {
    icon: Target,
    title: 'Targeted Delivery',
    description: 'Reach specific postcodes and demographics that matter most to your business.',
  },
  {
    icon: MapPin,
    title: 'GPS-Tracked',
    description: 'Real-time tracking ensures every leaflet reaches its intended destination.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Professional distributors who take pride in accurate, timely delivery.',
  },
  {
    icon: ClipboardCheck,
    title: 'Proof of Delivery',
    description: 'Distribution routes and photos are shared with you after each campaign.',
  },
];

export function LeafletDistributionSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="relative overflow-hidden py-20 bg-gradient-to-br from-primary via-violet-700 to-violet-900">
      <img src={visual('map-29')} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-10 mix-blend-luminosity" />
      <div className="container relative mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
            Door-to-Door Delivery
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Leaflet Distribution That Delivers Results
          </h2>
          <p className="text-violet-100 text-lg max-w-3xl mx-auto">
            Get your message directly into the hands of potential customers. Our GPS-tracked distribution ensures your leaflets reach every doorstep accurately and on time.
          </p>
        </motion.div>

        <div className="grid items-center gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_17rem_1fr] lg:grid-rows-2 lg:gap-x-12 max-w-6xl mx-auto mb-12">
          <PhoneMap name="map-04" className="mx-auto w-56 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full" />
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="group relative h-full rounded-2xl bg-white p-6 shadow-xl shadow-violet-950/20"
              initial={{ opacity: 1, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to="/contact">
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Button size="lg" className="text-lg px-8 shadow-elevated bg-white text-primary hover:bg-violet-50">
                Request a Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
