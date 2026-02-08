import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandValueStrip } from '@/components/home/BrandValueStrip';
import { TrustMetrics } from '@/components/home/TrustMetrics';
import { ClientLogos } from '@/components/home/ClientLogos';
import { AreasWeCover } from '@/components/home/AreasWeCover';
import { CoreServices } from '@/components/home/CoreServices';
import { AboutSection } from '@/components/home/AboutSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <BrandValueStrip />
        <TrustMetrics />
        <ClientLogos />
        <AreasWeCover />
        <CoreServices />
        <AboutSection />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
