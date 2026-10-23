import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Target, Users, CheckCircle, Home, TrendingUp, DollarSign, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import { LeafletDistributionSection } from '@/components/home/LeafletDistributionSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { AreasWeCover } from '@/components/home/AreasWeCover';
import { GpsTrackedRoutes } from '@/components/distribution/GpsTrackedRoutes';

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
    <section className="relative pt-36 lg:pt-40 pb-20 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
      <VioletHeroBackground showPins compact />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft border border-primary/10">
            <MapPin className="w-4 h-4" />
            100,000+ Leaflets Delivered Every Day
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            GPS-Tracked Leaflet Distribution That{' '}
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Delivers</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Over 100,000 leaflets distributed every day, GPS-tracked throughout — with route maps shared with you daily for full transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="text-lg px-8 shadow-elevated" asChild>
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/70 backdrop-blur-sm hover:bg-white" asChild>
                <Link to="/printing#instant-quote">View Pricing</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-background" preserveAspectRatio="none">
          <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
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
              className="bg-card rounded-2xl p-8 border border-border hover:border-violet-300/50 hover:shadow-elevated transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-violet-100 flex items-center justify-center mb-6">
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
    <section ref={ref} className="py-20 bg-gradient-to-b from-violet-50/50 to-purple-50/30 relative overflow-hidden">
      {/* Subtle orb */}
      <motion.div
        className="absolute top-10 right-[5%] w-48 h-48 rounded-full bg-gradient-to-br from-purple-200/20 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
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
              className="group relative overflow-hidden bg-white rounded-2xl p-7 border border-violet-100 shadow-soft hover:shadow-elevated hover:-translate-y-1.5 hover:border-primary/40 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {/* Gradient accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-violet-500 to-purple-400 opacity-70 group-hover:opacity-100 transition-opacity" />
              {/* Soft corner glow */}
              <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br from-primary/15 to-violet-200/20 blur-2xl group-hover:from-primary/25 transition-all" />

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center mb-5 shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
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
        <HowItWorks />
        <WhyItWorks />
        <LeafletDistributionSection />
        <FeatureBlocks />
        <AreasWeCover />
        <GpsTrackedRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default Distribution;
