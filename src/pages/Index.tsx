import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandValueStrip } from '@/components/home/BrandValueStrip';
import { ClientLogos } from '@/components/home/ClientLogos';
import { DesignServices } from '@/components/home/DesignServices';
import { PrintingServices } from '@/components/home/PrintingServices';
import { LeafletDistributionSection } from '@/components/home/LeafletDistributionSection';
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
        <AboutSection />
        <HowItWorks />
        <ClientLogos />
        <DesignServices />
        <PrintingServices />
        <LeafletDistributionSection />
        <AreasWeCover />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
