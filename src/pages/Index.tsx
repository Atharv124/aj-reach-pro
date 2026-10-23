import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandValueStrip } from '@/components/home/BrandValueStrip';
import { ClientLogos } from '@/components/home/ClientLogos';
import { AreasWeCover } from '@/components/home/AreasWeCover';
import { AboutSection } from '@/components/home/AboutSection';
import { TrustMetrics } from '@/components/home/TrustMetrics';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="overflow-x-clip">
        <HeroSection />
        <BrandValueStrip />
        <AboutSection />
        <TrustMetrics />
        <ClientLogos />
        <AreasWeCover />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
