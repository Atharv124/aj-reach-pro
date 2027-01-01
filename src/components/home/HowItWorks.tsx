import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MessageSquare, ClipboardList, Palette, Truck, ArrowRight } from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow';
import { SectionScene, visual } from '@/components/Visuals';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    image: undefined,
    imageAlt: '',
    title: 'Tell Us Your Goal',
    description: 'Share your objectives and target audience with our team.',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'bg-violet-400/30',
  },
  {
    icon: ClipboardList,
    number: '02',
    image: 'map-11',
    imageAlt: 'Planned leaflet delivery route on a map',
    title: 'Plan Your Campaign',
    description: 'We design a tailored distribution strategy for your needs.',
    gradient: 'from-purple-500 to-fuchsia-600',
    glow: 'bg-purple-400/30',
  },
  {
    icon: Palette,
    number: '03',
    image: 'cube',
    imageClass: 'object-right',
    imageAlt: 'A3 folded menu designed and printed for Cube Desserts',
    title: 'Design & Print',
    description: 'Professional design and high-quality printing handled for you.',
    gradient: 'from-fuchsia-500 to-pink-600',
    glow: 'bg-fuchsia-400/30',
  },
  {
    icon: Truck,
    number: '04',
    image: 'delivery-5',
    imageClass: 'object-[center_12%]',
    imageAlt: 'Leaflets being delivered on a residential street',
    title: 'Door-to-Door Distribution',
    description: 'Your leaflets delivered to the right doors at the right time.',
    gradient: 'from-indigo-500 to-violet-600',
    glow: 'bg-indigo-400/30',
  },
];

/** Step 1 has no photo of its own, so it shows the choices a customer sends us. */
function BriefPreview() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-start gap-1.5 bg-gradient-to-br from-violet-500 to-primary px-6 pt-4">
      {[['Size', 'A5'], ['Quantity', '10,000'], ['Area', 'Preston']].map(([k, v]) => (
        <div key={k} className="flex items-center justify-between rounded-lg bg-white/95 px-3 py-2 text-xs shadow">
          <span className="text-muted-foreground">{k}</span>
          <span className="font-bold text-foreground">{v}</span>
        </div>
      ))}
    </div>
  );
}

export function HowItWorks() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="how-it-works" ref={ref} className="isolate py-24 relative overflow-hidden">
      <SectionScene name="delivery-route" />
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
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20"
            initial={{ opacity: 1, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.9 }}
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
                  initial={{ opacity: 1, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 40 }}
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
                      className="relative h-full overflow-hidden rounded-3xl"
                    >
                      {/* Glow */}
                      <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full ${step.glow} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                      <div className="h-44 overflow-hidden">
                        {step.image ? (
                          <img src={visual(step.image)} alt={step.imageAlt} loading="lazy" className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${step.imageClass ?? ''}`} />
                        ) : (
                          <BriefPreview />
                        )}
                      </div>
                      <div className="relative px-6 pb-6">

                      {/* Icon */}
                      <div className="relative -mt-7 mb-4">
                        <motion.div
                          whileHover={{ rotate: 6, scale: 1.05 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                          className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg ring-4 ring-white`}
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
                      </div>
                    </motion.div>
                  </BorderGlow>
                </motion.div>

                {/* Connector arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white shadow-md items-center justify-center"
                    initial={{ opacity: 1, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0 }}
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
