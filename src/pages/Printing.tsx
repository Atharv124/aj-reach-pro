import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Palette, Printer, Package, Sparkles, CreditCard, FileText, Image, Calendar, Share2, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const designServices = [
  { icon: Sparkles, title: 'Business Logo & Branding', description: 'Complete brand identity design' },
  { icon: CreditCard, title: 'Business Cards', description: 'Professional card designs' },
  { icon: FileText, title: 'Flyers & Brochures', description: 'Eye-catching promotional materials' },
  { icon: Image, title: 'Posters & Banners', description: 'Large format designs' },
  { icon: Calendar, title: 'Menu Design', description: 'Restaurant & café menus' },
  { icon: Share2, title: 'Social Media Creatives', description: 'Digital marketing assets' },
  { icon: Gift, title: 'Event & Promotional Design', description: 'Special occasion materials' },
  { icon: Package, title: 'Packaging Design', description: 'Product packaging solutions' },
];

const printFeatures = [
  'Full-colour printing on premium paper',
  'Multiple sizes available (A5, A4, A3 and more)',
  'Matte or gloss finishes',
  'Bulk quantities at competitive prices',
  'Fast turnaround times',
  'Folding options available',
];

function PrintingHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Palette className="w-4 h-4" />
            Design & Print
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Professional Leaflet{' '}
            <span className="text-primary">Design & Printing</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            High-quality design and print services that support effective leaflet campaigns. From concept to creation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" asChild>
              <Link to="/pricing">View Pricing</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DesignServices() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Graphic Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From concept to creation, we design visuals that speak your brand's language.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {designServices.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-soft transition-all duration-300 group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrintingOverview() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Printer className="w-4 h-4" />
              Quality Printing
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              High-Quality Printing Services
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We handle design, print, and distribution together - ensuring consistency and quality control at every step. Your materials arrive ready to make an impact.
            </p>

            <ul className="space-y-4 mb-8">
              {printFeatures.map((feature, index) => (
                <motion.li
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Button size="lg" className="text-lg px-8" asChild>
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl p-8 aspect-square flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                <div className="bg-background rounded-xl p-6 shadow-soft">
                  <FileText className="w-10 h-10 text-primary mb-2" />
                  <p className="font-medium text-foreground">Leaflets</p>
                </div>
                <div className="bg-background rounded-xl p-6 shadow-soft">
                  <CreditCard className="w-10 h-10 text-primary mb-2" />
                  <p className="font-medium text-foreground">Cards</p>
                </div>
                <div className="bg-background rounded-xl p-6 shadow-soft">
                  <Image className="w-10 h-10 text-primary mb-2" />
                  <p className="font-medium text-foreground">Posters</p>
                </div>
                <div className="bg-background rounded-xl p-6 shadow-soft">
                  <Calendar className="w-10 h-10 text-primary mb-2" />
                  <p className="font-medium text-foreground">Menus</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Printing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PrintingHero />
        <DesignServices />
        <PrintingOverview />
      </main>
      <Footer />
    </div>
  );
};

export default Printing;
