import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Printer } from 'lucide-react';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import { DesignServices as SizeDesignServices } from '@/components/home/DesignServices';
import { PrintingServices } from '@/components/home/PrintingServices';
import { InstantQuote } from '@/components/printing/InstantQuote';

const printSizes = ['A6', 'A5', 'A4', 'A4 Extended', 'A3'];

function PrintingHero() {
  return (
    <section className="relative pt-36 lg:pt-40 pb-20 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
      <VioletHeroBackground compact scene="leaflet-sheets" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 1, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft border border-primary/10">
            <Printer className="w-4 h-4" />
            Get Your Leaflets Printed Today
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Professional Leaflet{' '}
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Design & Printing</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Print runs up to 100,000+ quantities.
            <span className="block">Available in A6, A5, A4, A4 Extended and A3 sizes.</span>
            <span className="block">High-quality finish with fast turnaround.</span>
          </p>

          {/* Sizes pill strip */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {printSizes.map((size) => (
              <span
                key={size}
                className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-primary/15 text-sm font-semibold text-primary shadow-soft"
              >
                {size}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="text-lg px-8 shadow-elevated"
                onClick={() => document.getElementById('instant-quote')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get a Free Quote
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-background" preserveAspectRatio="none">
          <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}


const Printing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="overflow-x-clip">
        <PrintingHero />
        <InstantQuote />
        <SizeDesignServices />
        <PrintingServices />
      </main>
      <Footer />
    </div>
  );
};

export default Printing;
