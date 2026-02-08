import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Printer, 
  FileCheck, 
  Layers, 
  Sparkles, 
  BoxSelect, 
  ShieldCheck 
} from 'lucide-react';

const printFeatures = [
  {
    icon: Printer,
    title: 'Professional Printing',
    description: 'State-of-the-art digital and offset printing for flawless results.',
  },
  {
    icon: Layers,
    title: 'Paper Quality Options',
    description: 'Choose from 130gsm to 350gsm paper weights to suit your needs.',
  },
  {
    icon: Sparkles,
    title: 'Matte & Gloss Finishes',
    description: 'Premium finish options including matte, gloss, and silk lamination.',
  },
  {
    icon: BoxSelect,
    title: 'Bulk Printing',
    description: 'Cost-effective bulk orders from 1,000 to 100,000+ pieces.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Control',
    description: 'Rigorous quality checks ensure perfect prints every time.',
  },
  {
    icon: FileCheck,
    title: 'Print-Ready Files',
    description: 'We prepare and optimize your designs for perfect print output.',
  },
];

export function PrintSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Step 2
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Print
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            High-quality printing services with premium materials and finishes to bring your designs to life.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {printFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group flex gap-4 bg-background rounded-2xl border border-border p-6 hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Paper Weight Visual */}
        <motion.div
          className="mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-background rounded-2xl border border-border p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
              Paper Weight Options
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['130gsm', '170gsm', '250gsm', '300gsm', '350gsm'].map((gsm, index) => (
                <motion.div
                  key={gsm}
                  className="px-6 py-3 rounded-full bg-secondary border border-border text-foreground font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, borderColor: 'hsl(var(--primary))' }}
                >
                  {gsm}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Connector Line to Next Section */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={isInView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="w-px h-20 bg-gradient-to-b from-primary/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
