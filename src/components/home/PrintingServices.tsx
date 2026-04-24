import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Check, FileText, CreditCard, Image, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ChromaGrid, { ChromaItem } from '@/components/ui/ChromaGrid';
import leafletsImg from '@/assets/print-leaflets.jpg';
import cardsImg from '@/assets/print-cards.jpg';
import postersImg from '@/assets/print-posters.jpg';
import menusImg from '@/assets/print-menus.jpg';

const features = [
  'Full-colour printing on premium paper',
  'Multiple sizes available (A5, A4, A3 and more)',
  'Matte or gloss finishes',
  'Bulk quantities at competitive prices',
  'Fast turnaround times',
  'Folding options available',
];

const products: ChromaItem[] = [
  {
    title: 'Leaflets',
    icon: <FileText className="w-8 h-8 text-white" />,
    image: leafletsImg,
    borderColor: '#7C3AED',
    gradient: 'linear-gradient(145deg, #7C3AED, #1a0b2e)',
  },
  {
    title: 'Cards',
    icon: <CreditCard className="w-8 h-8 text-white" />,
    image: cardsImg,
    borderColor: '#A855F7',
    gradient: 'linear-gradient(210deg, #A855F7, #1a0b2e)',
  },
  {
    title: 'Posters',
    icon: <Image className="w-8 h-8 text-white" />,
    image: postersImg,
    borderColor: '#8B5CF6',
    gradient: 'linear-gradient(165deg, #8B5CF6, #1a0b2e)',
  },
  {
    title: 'Menus',
    icon: <BookOpen className="w-8 h-8 text-white" />,
    image: menusImg,
    borderColor: '#C084FC',
    gradient: 'linear-gradient(195deg, #C084FC, #1a0b2e)',
  },
];

export function PrintingServices() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-violet-50/40 to-purple-50/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Premium Quality
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              High-Quality Printing Services
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We handle design, print, and distribution together — ensuring consistency and quality control at every step. Your materials arrive ready to make an impact.
            </p>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Link to="/printing">
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button size="lg" className="text-lg px-8 shadow-elevated">
                  Know More About Printing
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Product Cards - ChromaGrid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ChromaGrid items={products} columns={2} radius={260} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
