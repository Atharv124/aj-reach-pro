import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { FileText, Printer, Package, Star, Sticker, CreditCard, BookOpen, Flag, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';

const a5Pricing = [
  { quantity: '5,000', price: '£135' },
  { quantity: '10,000', price: '£180' },
  { quantity: '20,000', price: '£230' },
  { quantity: '25,000', price: '£290' },
  { quantity: '50,000', price: '£345' },
  { quantity: '100,000', price: '£600' },
];

const a4Pricing = [
  { quantity: '5,000', price: '£310' },
  { quantity: '10,000', price: '£420' },
  { quantity: '20,000', price: '£470' },
];

const a4ExtendedPricing = [
  { quantity: '5,000', price: '£580' },
  { quantity: '10,000', price: '£750' },
  { quantity: '20,000', price: '£950' },
  { quantity: '25,000', price: '£1,125' },
  { quantity: '50,000', price: '£1,600' },
];

const a3Pricing = [
  { quantity: '5,000', price: '£380' },
  { quantity: '10,000', price: '£600' },
  { quantity: '16,000', price: '£680' },
  { quantity: '20,000', price: '£825' },
  { quantity: '25,000', price: '£930' },
  { quantity: '50,000', price: '£2,050' },
];

const products = [
  { icon: FileText, name: 'Posters' },
  { icon: BookOpen, name: 'Menu Cards' },
  { icon: FileText, name: 'Leaflets / Flyers' },
  { icon: Flag, name: 'Banners' },
  { icon: CreditCard, name: 'Business Cards' },
  { icon: BookOpen, name: 'Invoice Books' },
  { icon: Package, name: 'Sign Boards' },
  { icon: Monitor, name: 'Screen Printing' },
  { icon: Sticker, name: 'Stickers / Window Stickers' },
];

function PricingHero() {
  return (
    <section className="relative pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            Transparent Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Competitive <span className="text-primary">Print Prices</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Transparent long-run printing prices. Quality materials, reliable delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="bg-secondary px-4 py-2 rounded-full">Delivery: 3–5 working days</span>
            <span className="bg-secondary px-4 py-2 rounded-full">Paper: 130 GSM</span>
            <span className="bg-secondary px-4 py-2 rounded-full">Also: 170, 250, 350 GSM</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface PricingTableProps {
  title: string;
  subtitle?: string;
  data: { quantity: string; price: string }[];
  delay?: number;
}

function PricingTable({ title, subtitle, data, delay = 0 }: PricingTableProps) {
  const { ref, isInView } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      className="bg-card rounded-2xl border border-border overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="bg-primary/5 px-6 py-4 border-b border-border">
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="divide-y divide-border">
        {data.map((row, index) => (
          <motion.div
            key={row.quantity}
            className="flex justify-between items-center px-6 py-4 hover:bg-secondary/50 transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.3, delay: delay + index * 0.05 }}
          >
            <span className="text-foreground font-medium">{row.quantity}</span>
            <span className="text-primary font-bold text-lg">{row.price}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function PricingTables() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingTable title="A5 Leaflets" data={a5Pricing} delay={0} />
          <PricingTable title="A4 Leaflets" data={a4Pricing} delay={0.1} />
          <PricingTable title="A4 Extended" subtitle="Larger format" data={a4ExtendedPricing} delay={0.2} />
          <PricingTable title="A3 Leaflets" data={a3Pricing} delay={0.3} />
        </div>

        <motion.p
          className="text-center text-muted-foreground mt-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Folding available if required. Contact us for custom quantities or special requirements.
        </motion.p>
      </div>
    </section>
  );
}

function OurProducts() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Products
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We offer a wide range of printing products to meet your business needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              className="bg-background rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-soft transition-all duration-300 text-center group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <product.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">{product.name}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button size="lg" className="text-lg px-8" asChild>
            <Link to="/contact">Get a Custom Quote</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PricingHero />
        <PricingTables />
        <OurProducts />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
