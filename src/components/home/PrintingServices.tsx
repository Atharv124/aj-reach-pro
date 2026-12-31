import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SampleSlideshow } from '@/components/ui/SampleSlideshow';
import { posterSamples } from '@/lib/designSamples';
import { visual } from '@/components/Visuals';

const features = [
  'Full-colour printing on 90gsm, 130gsm, 170gsm & 250gsm paper',
  'Sizes from A6 up to A3, plus A2 & A1 posters',
  'Light Box Display Posters & TV Screens',
  'Quantities from 5,000 to 100,000+',
  'Matte or Gloss finishes',
  'Multiple Folding Options',
];

// The client's posters, light box posters and TV menu screens.
const slides = posterSamples;

export function PrintingServices() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-14 sm:py-20 overflow-hidden bg-violet-900">
      {/* The client's own printed menus and leaflets */}
      <img src={visual('print-wall')} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-violet-800/90 to-violet-950/80" />
      <div className="container relative mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start max-w-6xl mx-auto [&>*]:min-w-0">
          {/* Content */}
          <motion.div
            initial={{ opacity: 1, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/15 text-white text-sm font-medium mb-4">
              Premium Quality
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              High-Quality Printing Services
            </h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Crisp, full-colour printing on various paper weights — 90gsm, 130gsm, 170gsm and 250gsm. Choose your size, finish and folding options, with quality-checked print runs.
            </p>

            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 1, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-medium">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button size="lg" variant="secondary" className="text-lg px-8 bg-white text-primary shadow-elevated hover:bg-white/90">
                  Get a Printing Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Image with product tabs */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={isInView ? { opacity: 1 } : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[min(38rem,68vh)]"
          >
            <div className="w-full min-w-0 rounded-2xl border border-border shadow-soft">
              <div className="p-2 sm:p-3 min-w-0 overflow-hidden bg-card rounded-2xl">
                <SampleSlideshow
                  images={slides}
                  previewAspect="aspect-square"
                  fit="contain"
                  interval={3500}
                  className="[&>div:nth-child(2)>button]:w-14 sm:[&>div:nth-child(2)>button]:w-16"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
