import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MessageSquare, ClipboardList, Palette, Truck } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Tell Us Your Goal',
    description: 'Share your objectives and target audience with our team.',
  },
  {
    icon: ClipboardList,
    number: '02',
    title: 'Plan Your Campaign',
    description: 'We design a tailored distribution strategy for your needs.',
  },
  {
    icon: Palette,
    number: '03',
    title: 'Design & Print',
    description: 'Professional design and high-quality printing handled for you.',
  },
  {
    icon: Truck,
    number: '04',
    title: 'Distribute with Precision',
    description: 'Your leaflets delivered to the right doors at the right time.',
  },
];

export function HowItWorks() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From initial consultation to final delivery, we make leaflet marketing simple.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: '0%' }}
              animate={isInView ? { width: '100%' } : { width: '0%' }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Step circle */}
                <div className="relative z-10 mx-auto mb-6">
                  <motion.div
                    className="w-20 h-20 rounded-full bg-card border-2 border-primary shadow-soft flex items-center justify-center mx-auto"
                    whileHover={{ scale: 1.1 }}
                  >
                    <step.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
