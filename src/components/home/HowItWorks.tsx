import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MessageSquare, ClipboardList, Palette, Truck, ArrowRight } from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Tell Us Your Goal',
    description: 'Share your objectives and target audience with our team.',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'bg-violet-400/30',
  },
  {
    icon: ClipboardList,
    number: '02',
    title: 'Plan Your Campaign',
    description: 'We design a tailored distribution strategy for your needs.',
    gradient: 'from-purple-500 to-fuchsia-600',
    glow: 'bg-purple-400/30',
  },
  {
    icon: Palette,
    number: '03',
    title: 'Design & Print',
    description: 'Professional design and high-quality printing handled for you.',
    gradient: 'from-fuchsia-500 to-pink-600',
    glow: 'bg-fuchsia-400/30',
  },
  {
    icon: Truck,
    number: '04',
    title: 'Door-to-Door Distribution',
    description: 'Your leaflets delivered to the right doors at the right time.',
    gradient: 'from-indigo-500 to-violet-600',
    glow: 'bg-indigo-400/30',
  },
];

export function HowItWorks() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="how-it-works" ref={ref} className="py-24 relative overflow-hidden">
      {/* Ambient background orbs */}
      <motion.div
        className="absolute top-10 left-[5%] w-72 h-72 rounded-full bg-gradient-to-br from-violet-300/20 to-purple-300/10 blur-3xl"
        animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 right-[5%] w-80 h-80 rounded-full bg-gradient-to-br from-fuchsia-300/20 to-pink-300/10 blur-3xl"
        animate={{ y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            Our Process
          </motion.span>
          <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
            How It <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From initial consultation to final delivery, we make leaflet marketing simple.
          </p>
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative group">
                <motion.div
                  className="relative h-full"
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: [0.21, 1.02, 0.73, 1] }}
                >
                  {/* Card with animated border glow */}
                  <BorderGlow
                    borderRadius={24}
                    glowRadius={28}
                    glowIntensity={0.7}
                    coneSpread={18}
                    rotationDuration={6 + index * 0.5}
                    edgeProximity={85}
                    backgroundColor="hsl(0 0% 100% / 0.7)"
                    glowColor="270 80 65"
                    colors={['#a855f7', '#d946ef', '#7c3aed']}
                    className="h-full"
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="relative h-full p-6 overflow-hidden"
                    >
                      {/* Glow */}
                      <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full ${step.glow} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                      {/* Big step number watermark */}
                      <span className="absolute top-3 right-4 text-6xl font-black text-foreground/[0.04] select-none leading-none">
                        {step.number}
                      </span>

                      {/* Icon */}
                      <div className="relative mb-5">
                        <motion.div
                          whileHover={{ rotate: 6, scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                          className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                        >
                          <step.icon className="w-7 h-7 text-white" strokeWidth={2.2} />
                          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} blur-xl opacity-50 -z-10`} />
                        </motion.div>
                      </div>

                      {/* Step badge */}
                      <span className="inline-block text-xs font-bold tracking-widest text-primary/70 mb-2">
                        STEP {step.number}
                      </span>

                      {/* Content */}
                      <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </BorderGlow>
                </motion.div>

                {/* Connector arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white shadow-md items-center justify-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.15 }}
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-primary" strokeWidth={3} />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
