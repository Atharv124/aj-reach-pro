import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Phone, Mail, MapPin, Send, ChevronsRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import LogoLoop from '@/components/ui/LogoLoop';
import grovebite from '@/assets/clients/grovebite.png';
import fourElephants from '@/assets/clients/four-elephants.png';
import chesters from '@/assets/clients/chesters.png';
import daisyTandoori from '@/assets/clients/daisy-tandoori.png';
import gulshan from '@/assets/clients/gulshan.png';
import kanoha from '@/assets/clients/kanoha.png';
import krunchys from '@/assets/clients/krunchys.png';
import naafiah from '@/assets/clients/naafiah.png';
import smokies from '@/assets/clients/smokies.png';
import venicePapas from '@/assets/clients/venice-papas.png';

const clientLogos = [
  { src: grovebite, alt: 'Grovebite' },
  { src: fourElephants, alt: 'Four Elephants' },
  { src: chesters, alt: 'Chesters' },
  { src: daisyTandoori, alt: 'Daisy Tandoori' },
  { src: gulshan, alt: 'Gulshan' },
  { src: kanoha, alt: 'Kanoha' },
  { src: krunchys, alt: "Krunchy's" },
  { src: naafiah, alt: 'Naafiah' },
  { src: smokies, alt: 'Smokies' },
  { src: venicePapas, alt: 'Venice Papas' },
];

function ContactClientLogos() {
  return (
    <section className="py-14 bg-background border-b border-violet-100/60">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-foreground mb-8">
          Trusted by Local Businesses
        </h2>
        <LogoLoop
          logos={clientLogos}
          speed={60}
          direction="left"
          logoHeight={56}
          gap={64}
          fadeOut
          fadeOutColor="hsl(var(--background))"
          scaleOnHover
          pauseOnHover
          ariaLabel="Clients we've worked with"
        />
      </div>
    </section>
  );
}

const WHATSAPP_NUMBER = '447473444003';

const contactCards = [
  {
    icon: Phone,
    title: '(+44) 7473 444003',
    description: 'Call us anytime for a quick chat about your leaflet campaign or to get a fast quote.',
    action: 'tel:07473444003',
  },
  {
    icon: Mail,
    title: 'info@ajdistribution.co.uk',
    description: 'Drop us an email with your brief and our team will get back to you within one working day.',
    action: 'mailto:info@ajdistribution.co.uk',
  },
  {
    icon: MapPin,
    title: 'Blackburn, Lancashire',
    description: 'Based in BB2 3RY, serving businesses across Lancashire and the wider North-West.',
  },
];

function ContactHero() {
  return (
    <section className="relative pt-32 pb-24 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
      <VioletHeroBackground showWaves={false} compact />

      {/* Decorative chevrons - left */}
      <motion.div
        className="hidden md:flex absolute top-1/2 left-[8%] -translate-y-1/2 text-primary/30"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <ChevronsRight className="w-12 h-12" />
        <ChevronsRight className="w-12 h-12 -ml-6" />
        <ChevronsRight className="w-12 h-12 -ml-6" />
      </motion.div>

      {/* Decorative chevrons - right */}
      <motion.div
        className="hidden md:flex absolute top-1/2 right-[8%] -translate-y-1/2 text-primary/30"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <ChevronsRight className="w-12 h-12" />
        <ChevronsRight className="w-12 h-12 -ml-6" />
        <ChevronsRight className="w-12 h-12 -ml-6" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-soft border border-primary/10">
            <Send className="w-4 h-4" />
            Get In Touch
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-4">
            Contact{' '}
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">Us</span>
          </h1>
          {/* Wavy underline */}
          <svg viewBox="0 0 200 12" className="w-40 h-3 mx-auto mb-6 text-primary/60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M2,6 Q25,1 50,6 T100,6 T150,6 T198,6" />
          </svg>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Speak to our team about leaflet distribution, printing, or design. We're here to help you reach more local customers across the North-West.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto fill-background" preserveAspectRatio="none">
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const { ref, isInView } = useScrollAnimation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const whatsappMessage = `
*New Enquiry from Website*

*Name:* ${name}
*Phone:* ${phone || 'Not provided'}
*Email:* ${email}

*Message:*
${message}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    setIsSubmitting(false);
  };

  const handleQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('quote-email') as string;
    const msg = `*Quick Quote Request*\n\n*Email:* ${email}\n\nPlease send me a quick quote for leaflet distribution.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Form - 2 cols */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Input name="email" type="email" placeholder="Email" required className="h-14 bg-violet-50 border-violet-100 rounded-full px-6" />
                <Input name="phone" type="tel" placeholder="Phone" className="h-14 bg-violet-50 border-violet-100 rounded-full px-6" />
              </div>
              <Input name="name" placeholder="Name" required className="h-14 bg-violet-50 border-violet-100 rounded-full px-6" />
              <Textarea name="message" placeholder="Message" rows={7} required className="bg-violet-50 border-violet-100 rounded-3xl px-6 py-4 resize-none" />

              <Button type="submit" disabled={isSubmitting} className="rounded-full px-7 h-11 bg-primary hover:bg-primary/90 text-primary-foreground">
                {isSubmitting ? 'Sending...' : 'Submit Message'}
              </Button>
            </form>
          </motion.div>

          {/* Quick Quote Card - 1 col */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative bg-gradient-to-br from-primary to-violet-700 rounded-2xl p-8 text-primary-foreground overflow-hidden h-full shadow-lg">
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Quick Quote
                </div>
                <h3 className="text-2xl font-bold mb-3">Get a Fast Quote</h3>
                <p className="text-sm text-white/85 mb-6 leading-relaxed">
                  Pop in your email and we'll send you a tailored quote for leaflet design, print or door-to-door distribution within hours.
                </p>
                <form onSubmit={handleQuoteSubmit} className="space-y-3">
                  <Input
                    name="quote-email"
                    type="email"
                    placeholder="Your email"
                    required
                    className="h-12 bg-white/95 border-0 text-foreground placeholder:text-muted-foreground rounded-xl px-4"
                  />
                  <Button type="submit" className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-xl">
                    Request Quote
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoCards() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="pb-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {contactCards.map((card, i) => {
            const isHighlight = i === 2;
            const Wrapper = card.action ? 'a' : 'div';
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Wrapper
                  {...(card.action ? { href: card.action } : {})}
                  className={`flex gap-4 items-start rounded-2xl p-6 h-full transition-all hover:-translate-y-1 hover:shadow-lg ${
                    isHighlight
                      ? 'bg-card border-2 border-primary/20 shadow-soft'
                      : 'bg-violet-50 border border-violet-100'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    isHighlight ? 'bg-gradient-to-br from-primary to-violet-600 text-white' : 'bg-white text-primary shadow-soft'
                  }`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base sm:text-lg text-foreground mb-1.5 break-words">{card.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                  </div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>

        {/* Map */}
        <motion.div
          className="mt-10 max-w-6xl mx-auto rounded-2xl overflow-hidden border border-violet-100 shadow-soft"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <iframe
            title="A&J Distribution Location"
            src="https://www.google.com/maps?q=Blackburn,Lancashire,BB2+3RY,UK&output=embed"
            className="w-full h-80 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ContactHero />
        <ContactClientLogos />
        <ContactFormSection />
        <ContactInfoCards />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
