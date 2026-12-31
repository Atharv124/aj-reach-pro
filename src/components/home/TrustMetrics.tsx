import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCountUp } from '@/hooks/useCountUp';
import { Calendar, Layers, Users } from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow';
import { visual } from '@/components/Visuals';

const metrics = [
  {
    icon: Calendar,
    value: 20,
    suffix: '+',
    label: 'Years of Experience',
  },
  {
    icon: Layers,
    value: 500,
    suffix: 'M+',
    label: 'Leaflets Distributed',
  },
  {
    icon: Users,
    value: 250,
    suffix: '+',
    label: 'Valued Clients',
  },
];

function MetricCard({
  icon: Icon,
  value,
  suffix,
  label,
  isInView,
  delay,
}: {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  isInView: boolean;
  delay: number;
}) {
  const count = useCountUp({ end: value, enabled: isInView, duration: 2000 });

  return (
    <motion.div
      initial={{ opacity: 1, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 30 }}
      transition={{ duration: 0.6, delay }}
    >
      <BorderGlow
        backgroundColor="hsl(var(--card))"
        glowColor="270 80 65"
        colors={['#a855f7', '#c084fc', '#7c3aed']}
        borderRadius={16}
        glowRadius={28}
        glowIntensity={0.85}
        coneSpread={18}
        rotationDuration={6 + delay * 4}
      >
        <div className="text-center p-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
            {count}
            <span className="text-primary">{suffix}</span>
          </div>
          <p className="text-muted-foreground font-medium">{label}</p>
        </div>
      </BorderGlow>
    </motion.div>
  );
}

export function TrustMetrics() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary via-violet-700 to-violet-900 relative overflow-hidden">
      <img src={visual('map-29')} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-10 mix-blend-luminosity" />
      <motion.div
        className="absolute top-10 left-[10%] w-48 h-48 rounded-full bg-gradient-to-br from-purple-200/15 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -10, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Businesses Trust A&J Leaflet Distribution
          </h2>
          <p className="text-violet-100 text-lg max-w-2xl mx-auto">
            Decades of reliable service, millions of successful deliveries, and hundreds of satisfied clients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.label}
              {...metric}
              isInView={isInView}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
