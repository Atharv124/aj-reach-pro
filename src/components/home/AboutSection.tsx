import { SectionScene } from '@/components/Visuals';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { CheckCircle } from 'lucide-react';
import { routeMaps } from '@/lib/routeMaps';
import { deliveryPhoto } from '@/lib/deliveryPhotos';
import { getUniqueCompanySamples } from '@/lib/designSamples';

// One design per business, so no leaflet repeats in the grid.
const designs = getUniqueCompanySamples('A5').examples.slice(0, 3);
// Mixed row by row: route map, delivery photo, design sample.
const aboutPhotos = [0, 1, 2].flatMap((i) => [
  { src: routeMaps[i * 4].src, alt: 'GPS-tracked distribution route map' },
  // Row 2 uses delivery photo 8 (client asked for the previous row-2 photo to be changed).
  { src: deliveryPhoto(['delivery-1', 'delivery-8', 'delivery-7'][i]).src, alt: 'Leaflets out on delivery' },
  designs[i],
]);

const highlights = [
  'Over 20 Years of Leaflet Marketing Experience across Lancashire',
  '50,000+ Leaflets Distributed Every Day',
  'Every round GPS-tracked — you see exactly where your leaflets went',
  'One team for Design, Print and Distribution — no middlemen, no delays',
  'Trusted by 250+ Local Businesses, from Takeaways to National Brands',
];

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="isolate py-20 bg-gradient-to-b from-violet-50/30 to-purple-50/20 relative overflow-hidden">
      <SectionScene name="leaflet-sheets" />
      <motion.div
        className="absolute bottom-20 right-[8%] w-40 h-40 rounded-full bg-gradient-to-br from-violet-200/15 to-purple-300/10 blur-3xl"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 1, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              About A&J Leaflet Distribution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Delivering Results for Over Two Decades
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              A&J Leaflet Distribution provides a complete leaflet marketing solution for businesses 
              that want control, consistency, and real local reach. Unlike basic leaflet drops, 
              our campaigns are planned, managed, and executed with precision.
            </p>
            <ul className="space-y-4">
              {highlights.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 1, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 1, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-lg mx-auto">
              {aboutPhotos.map((p, i) => (
                <motion.div
                  key={p.src}
                  className="relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-card shadow-soft"
                  initial={{ opacity: 1, scale: 0.94 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                >
                  <img src={p.src} alt={p.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
