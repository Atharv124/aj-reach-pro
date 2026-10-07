import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { CheckCircle } from 'lucide-react';

const highlights = [
  'Over 20 years of leaflet marketing experience across the North-West',
  '100,000+ leaflets designed, printed and delivered every single day',
  'Every round GPS-tracked — you see exactly where your leaflets went',
  'One team for design, print and distribution — no middlemen, no delays',
  'Trusted by 250+ local businesses, from takeaways to national brands',
];

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-violet-50/30 to-purple-50/20 relative overflow-hidden">
      <motion.div
        className="absolute bottom-20 right-[8%] w-40 h-40 rounded-full bg-gradient-to-br from-violet-200/15 to-purple-300/10 blur-3xl"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              About A&J Distribution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Delivering Results for Over Two Decades
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              A&J Distribution provides a complete leaflet marketing solution for businesses 
              that want control, consistency, and real local reach. Unlike basic leaflet drops, 
              our campaigns are planned, managed, and executed with precision.
            </p>
            <ul className="space-y-4">
              {highlights.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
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
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative background circles */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-primary/20" />
              <div className="absolute top-8 left-8 right-8 bottom-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent border border-primary/10" />
              
              {/* Content cards */}
              <motion.div
                className="absolute top-12 left-4 right-4 p-6 rounded-xl bg-card shadow-elevated border border-border"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl">📬</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">100M+ Delivered</p>
                    <p className="text-sm text-muted-foreground">Leaflets distributed</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-12 left-4 right-4 p-6 rounded-xl bg-card shadow-elevated border border-border"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Trusted Partner</p>
                    <p className="text-sm text-muted-foreground">250+ satisfied clients</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
