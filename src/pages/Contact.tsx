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
import { clientLogos as clients } from '@/lib/clientLogos';

const clientLogos = clients.map(({ src, name }) => ({ src, alt: name }));

function ContactClientLogos() {
  return (
    <section className="py-14 bg-background border-b border-violet-100/60 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-foreground mb-8">
          Trusted by Local Businesses
        </h2>
      </div>
      <LogoLoop
        logos={clientLogos}
        speed={60}
        direction="left"
        logoHeight={96}
        gap={96}
        fadeOut
        fadeOutColor="hsl(var(--background))"
        scaleOnHover
        pauseOnHover
        ariaLabel="Clients we've worked with"
      />
    </section>
  );
}

const WHATSAPP_NUMBER = '447429477541';

const contactCards = [
  {
    icon: Phone,
    title: '07473 444003',
    description: 'Call us on 07473 444003, or WhatsApp 07429 477541, for a quick chat about your leaflet campaign or to get a fast quote.',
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
    description: 'Based in BB2 3RY, serving businesses across Lancashire.',
  },
];

function ContactHero() {
  return (
    <section className="relative pt-36 lg:pt-40 pb-24 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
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
            Speak to our team about leaflet distribution, printing, or design. We're here to help you reach more local customers across Lancashire.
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
*Business:* ${formData.get('business') || 'Not provided'}
*Services:* ${formData.getAll('services').join(', ') || 'Not specified'}
*Quantity:* ${formData.get('quantity') || 'Not specified'}
*Area:* ${formData.get('area') || 'Not specified'}

*Message:*
${message}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    setIsSubmitting(false);
  };

  return (
    <section ref={ref} id="quote-request" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div className="max-w-4xl mx-auto" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 0.6 }}>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-3"><Sparkles className="w-4 h-4" /> Quick Quote</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">Get a Fast Quote</h2>
            <p className="text-muted-foreground text-lg">Tell us what you need for your design, printing or distribution campaign.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <label className="space-y-2 block text-sm font-medium text-foreground">Name<Input name="name" autoComplete="name" required className="h-12 bg-card" /></label>
              <label className="space-y-2 block text-sm font-medium text-foreground">Business name<Input name="business" autoComplete="organization" className="h-12 bg-card" /></label>
              <label className="space-y-2 block text-sm font-medium text-foreground">Email<Input name="email" type="email" autoComplete="email" required className="h-12 bg-card" /></label>
              <label className="space-y-2 block text-sm font-medium text-foreground">Phone<Input name="phone" type="tel" autoComplete="tel" className="h-12 bg-card" /></label>
            </div>
            <fieldset>
              <legend className="text-sm font-medium text-foreground mb-3">Services required</legend>
              <div className="flex flex-wrap gap-6">
                {['Design', 'Printing', 'Distribution'].map(service => <label key={service} className="flex items-center gap-2 text-sm text-foreground"><input type="checkbox" name="services" value={service} className="h-4 w-4 accent-primary" />{service}</label>)}
              </div>
            </fieldset>
            <div className="grid sm:grid-cols-2 gap-6">
              <label className="space-y-2 block text-sm font-medium text-foreground">Quantity<Input name="quantity" type="number" min="1" className="h-12 bg-card" /></label>
              <label className="space-y-2 block text-sm font-medium text-foreground">Delivery area / postcode<Input name="area" className="h-12 bg-card" /></label>
            </div>
            <label className="space-y-2 block text-sm font-medium text-foreground">Campaign details<Textarea name="message" rows={5} required className="bg-card resize-none" /></label>
            <Button type="submit" disabled={isSubmitting} size="lg" className="gap-2"><Send className="w-4 h-4" />{isSubmitting ? 'Opening WhatsApp...' : 'Request Quote on WhatsApp'}</Button>
          </form>
        </motion.div>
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
        <ContactFormSection />
        <ContactClientLogos />
        <ContactInfoCards />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
