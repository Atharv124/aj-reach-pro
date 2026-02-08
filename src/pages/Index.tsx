import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandValueStrip } from '@/components/home/BrandValueStrip';
import { TrustMetrics } from '@/components/home/TrustMetrics';
import { ClientLogos } from '@/components/home/ClientLogos';
import { DesignSection } from '@/components/home/DesignSection';
import { PrintSection } from '@/components/home/PrintSection';
import { DistributionSection } from '@/components/home/DistributionSection';
import { AreasWeCover } from '@/components/home/AreasWeCover';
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
        <DesignSection />
        <PrintSection />
        <DistributionSection />
        <AreasWeCover />
        <AboutSection />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
