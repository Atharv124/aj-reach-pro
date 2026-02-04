import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Target, Users, CheckCircle, Home, TrendingUp, DollarSign, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Home,
    title: 'Door-to-Door Delivery',
    description: 'Every leaflet is hand-delivered directly through letterboxes - no random placement, no missed households.',
  },
  {
    icon: Target,
    title: 'Area & Postcode Targeting',
    description: 'Choose exactly where your leaflets go. Target specific postcodes, streets, or entire areas with precision.',
  },
  {
    icon: Users,
    title: 'Managed Campaigns',
    description: 'From planning to execution, we handle every aspect of your distribution campaign with expert oversight.',
  },
];

const benefits = [
  {
    icon: Eye,
    title: 'High Visibility',
    description: 'Leaflets get noticed in the home - they sit on tables, get pinned to fridges, and stay visible.',
  },
  {
    icon: DollarSign,
    title: 'Cost-Effective',
    description: 'One of the most affordable ways to reach thousands of local households with your message.',
  },
  {
    icon: TrendingUp,
    title: 'No Digital Competition',
    description: 'Stand out from the digital noise. Physical marketing cuts through when screens are overwhelming.',
  },
  {
    icon: CheckCircle,
    title: 'Strong Brand Recall',
    description: 'Tangible materials create lasting impressions and better brand recognition over time.',
  },
];

function DistributionHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            Precision Distribution
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Targeted Leaflet Distribution That{' '}
            <span className="text-primary">Delivers</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Professional door-to-door leaflet delivery designed to maximise local visibility and response. Reach the right households with precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link to="/contact">Request a Quote</Link>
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

function FeatureBlocks() {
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
            How We Distribute
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our distribution process is designed for maximum impact and accountability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyItWorks() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Leaflet Distribution Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            In an increasingly digital world, physical marketing stands out.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="bg-background rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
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
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

const Distribution = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <DistributionHero />
        <FeatureBlocks />
        <WhyItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default Distribution;
