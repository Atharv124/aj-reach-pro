import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Target, Users, CheckCircle, Home, TrendingUp, PoundSterling, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import { LeafletDistributionSection } from '@/components/home/LeafletDistributionSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { AreasWeCover } from '@/components/home/AreasWeCover';
import { GpsTrackedRoutes } from '@/components/distribution/GpsTrackedRoutes';
import { SectionScene, visual } from '@/components/Visuals';

const features = [
  {
    icon: Home,
    step: '01',
    image: 'delivery-8',
    imageAlt: 'Leaflets held up at a front door letterbox',
    title: 'Door-to-Door Delivery',
    description: 'Every leaflet is posted by hand through a letterbox — never left in bundles, on doorsteps or in communal areas.',
    points: ['Hand-delivered to each household', 'Respects "No Junk Mail" signs', 'Solus or shared delivery options'],
  },
  {
    icon: Target,
    step: '02',
    image: 'map-27',
    imageAlt: 'Route map showing the streets covered in one round',
    title: 'Area & Postcode Targeting',
    description: 'We plan your rounds around the streets that matter to you, so your budget reaches the right customers.',
    points: ['Choose towns, postcodes or streets', 'Focus around your shop or delivery radius', 'Avoid areas you already cover'],
  },
  {
    icon: Users,
    step: '03',
    image: 'delivery-9',
    imageAlt: 'A distributor holding a set of leaflets on a round',
    imageClass: 'object-[center_28%]',
    title: 'Managed Campaigns',
    description: 'One team looks after your campaign from planning to the final letterbox, and keeps you updated throughout.',
    points: ['Dedicated, experienced distributors', 'GPS-tracked on every round', 'Route maps and photos shared after delivery'],
  },
];

const benefits = [
  {
    icon: Eye,
    title: 'High Visibility',
    description: 'Leaflets get noticed in the home — they sit on tables, get pinned to fridges, and stay visible.',
  },
  {
    icon: PoundSterling,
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
      <VioletHeroBackground compact scene="street-map" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 1, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft border border-primary/10">
            <MapPin className="w-4 h-4" />
            50,000+ Leaflets Distributed Every Day
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            GPS-Tracked Leaflet Distribution That{' '}
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Delivers</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Over 50,000 leaflets distributed every day, with GPS-tracked distribution and route maps shared with you for full transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="text-lg px-8 shadow-elevated" asChild>
                <Link to="/contact">Request a Quote</Link>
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
    <section ref={ref} className="relative isolate py-20 bg-background">
      <SectionScene name="leaflet-sheets" />
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How We Distribute
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our distribution process is designed for maximum impact and accountability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-b from-card to-violet-50/60 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="h-60 overflow-hidden">
                <img src={visual(feature.image)} alt={feature.imageAlt} loading="lazy" className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${feature.imageClass ?? ''}`} />
              </div>
              <div className="relative px-8 pb-8">
              <span className="absolute right-6 top-4 text-5xl leading-none font-black text-primary/10 select-none">{feature.step}</span>
              <div className="relative -mt-7 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center mb-5 shadow-lg shadow-primary/25 ring-4 ring-white">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="relative text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="relative text-muted-foreground leading-relaxed mb-5">{feature.description}</p>
              <ul className="relative space-y-2.5 border-t border-violet-100 pt-5">
                {feature.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
              </div>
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
    <section ref={ref} className="isolate py-20 bg-gradient-to-b from-violet-50/50 to-purple-50/30 relative overflow-hidden">
      <SectionScene name="leaflet-sheets" />
      {/* Subtle orb */}
      <motion.div
        className="absolute top-10 right-[5%] w-48 h-48 rounded-full bg-gradient-to-br from-purple-200/20 to-violet-300/10 blur-3xl"
        animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Leaflet Distribution Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            In an increasingly digital world, physical marketing stands out.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] max-w-6xl mx-auto">
        <div className="relative min-h-[22rem] overflow-hidden rounded-3xl shadow-elevated">
          <img src={visual('delivery-2')} alt="A handful of local business leaflets ready to be posted" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="group relative overflow-hidden bg-white rounded-2xl p-7 border border-violet-100 shadow-soft hover:shadow-elevated hover:-translate-y-1.5 hover:border-primary/40 transition-all duration-300"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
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
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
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
        {/* Order requested by the client: photos right after the hero's Request a Quote button. */}
        <GpsTrackedRoutes />
        <HowItWorks />
        <WhyItWorks />
        <AreasWeCover />
        <LeafletDistributionSection />
        <FeatureBlocks />
        <GpsTrackedRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default Distribution;
