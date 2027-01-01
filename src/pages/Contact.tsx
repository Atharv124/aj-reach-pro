import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Phone, Mail, MapPin, Send, ChevronsRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { quoteLinks, sendQuoteRequest, type QuoteRequest } from '@/lib/quoteEmail';
import { useState } from 'react';
import { VioletHeroBackground } from '@/components/VioletHeroBackground';
import LogoLoop from '@/components/ui/LogoLoop';
import { clientLogos as clients } from '@/lib/clientLogos';
import { visual } from '@/components/Visuals';
import { WhatsAppIcon } from '@/components/WhatsAppButton';

const clientLogos = clients.map(({ src, name }) => ({ src, alt: name }));

function ContactClientLogos() {
  return (
    <section className="relative py-16 sm:py-20 bg-violet-900 overflow-hidden">
      {/* The client's own printed menus and leaflets, as on the Printing page */}
      <img src={visual('print-wall')} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-violet-800/90 to-violet-950/80" />
      <div className="container relative mx-auto px-4">
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 sm:mb-10">
          Trusted by Local Businesses
        </h2>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-white py-8 shadow-elevated">
          <LogoLoop
            logos={clientLogos}
            speed={60}
            direction="left"
            logoHeight={96}
            gap={96}
            fadeOut
            fadeOutColor="#ffffff"
            scaleOnHover
            pauseOnHover
            ariaLabel="Clients we've worked with"
          />
        </div>
      </div>
    </section>
  );
}

const contactCards = [
  {
    icon: Phone,
    title: '07473 444003',
    description: 'Call us on 07473 444003, or WhatsApp 07429 477541, for a Quick Chat about your Leaflet Campaign or to get a Fast Quote.',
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
    description: 'Serving Businesses Across the North West.',
  },
];

function ContactHero() {
  return (
    <section className="relative pt-36 lg:pt-40 pb-24 bg-gradient-to-br from-violet-50 via-purple-50/80 to-blue-50 overflow-hidden">
      <VioletHeroBackground compact />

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
            Get in Touch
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
            Speak to our team about Leaflet Distribution, Printing or Design. We're here to help you reach more Local Customers across Lancashire.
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

const SERVICES = [
  { value: 'Design', hint: 'Leaflet & menu design' },
  { value: 'Printing', hint: 'High-quality print runs' },
  { value: 'Distribution', hint: 'GPS-tracked delivery' },
];

const fieldLabel = 'space-y-2 block text-sm font-medium text-foreground';

function ContactFormSection() {
  const { ref, isInView } = useScrollAnimation();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [services, setServices] = useState<string[]>([]);
  const [unsent, setUnsent] = useState<QuoteRequest | null>(null);
  const links = unsent && quoteLinks(unsent);

  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('_honey')) return; // spam bot filled the hidden field
    const request: QuoteRequest = {
      name: String(fd.get('name') ?? ''),
      business: String(fd.get('business') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      services,
      quantity: String(fd.get('quantity') ?? ''),
      area: String(fd.get('area') ?? ''),
      message: String(fd.get('message') ?? ''),
    };
    setStatus('sending');
    setUnsent(null);
    try {
      await sendQuoteRequest(request);
      form.reset();
      setServices([]);
      setStatus('sent');
    } catch {
      setUnsent(request);
      setStatus('error');
    }
  };

  return (
    <section ref={ref} id="quote-request" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div className="grid gap-10 lg:grid-cols-[1fr_21rem] max-w-6xl mx-auto" initial={{ opacity: 1, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 30 }} transition={{ duration: 0.6 }}>
          <div>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-3"><Sparkles className="w-4 h-4" /> Quick Quote</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Get a Fast Quote</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid sm:grid-cols-2 gap-6">
              <label className={fieldLabel}>Name<Input name="name" autoComplete="name" required className="h-12 bg-card" /></label>
              <label className={fieldLabel}>Business Name<Input name="business" autoComplete="organization" className="h-12 bg-card" /></label>
              <label className={fieldLabel}>Email<Input name="email" type="email" autoComplete="email" required className="h-12 bg-card" /></label>
              <label className={fieldLabel}>Contact Number<Input name="phone" type="tel" autoComplete="tel" required className="h-12 bg-card" /></label>
            </div>
            <fieldset>
              <legend className="text-lg sm:text-xl font-semibold text-foreground mb-3">Services Required</legend>
              <div className="grid sm:grid-cols-3 gap-3">
                {SERVICES.map(({ value, hint }) => {
                  const on = services.includes(value);
                  return (
                    <label
                      key={value}
                      className={`flex items-center gap-3 rounded-xl border-2 px-4 py-4 cursor-pointer transition-all ${on ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/40'}`}
                    >
                      <input type="checkbox" name="services" value={value} checked={on} onChange={() => toggleService(value)} className="h-5 w-5 accent-primary shrink-0" />
                      <span>
                        <span className="block text-base font-semibold text-foreground">{value}</span>
                        <span className="block text-xs text-muted-foreground">{hint}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="grid sm:grid-cols-2 gap-6">
              <label className={fieldLabel}>
                Quantities
                <Input name="quantity" type="number" min={5000} step={5000} inputMode="numeric" placeholder="e.g. 10000" className="h-12 bg-card" />
                <span className="block text-xs font-normal text-muted-foreground">In multiples of 5,000 — use the arrows to go up or down.</span>
              </label>
              <label className={fieldLabel}>Delivery Areas / Postcodes<Input name="area" placeholder="e.g. Blackburn BB1, BB2" className="h-12 bg-card" /></label>
            </div>
            <label className={fieldLabel}>Campaign Details<Textarea name="message" rows={5} required className="bg-card resize-none" /></label>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Button type="submit" disabled={status === 'sending'} size="lg" className="gap-2"><Send className="w-4 h-4" />{status === 'sending' ? 'Sending...' : 'Request a Quote'}</Button>
              {status === 'sent' && (
                <p role="status" className="flex items-center gap-2 text-sm font-medium text-green-700"><CheckCircle2 className="w-5 h-5" />Thanks! Your quote request has been sent — we'll be in touch shortly.</p>
              )}
            </div>
            {status === 'error' && links && (
              <div role="alert" className="rounded-2xl border border-violet-200 bg-white p-5 shadow-soft">
                <p className="font-semibold text-foreground">One more step to send your request</p>
                <p className="mt-1 text-sm text-muted-foreground">Your details are ready. Choose WhatsApp or Email, then press send.</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#1fb855]"><WhatsAppIcon className="h-5 w-5" />Send on WhatsApp</a>
                  <a href={links.email} className="flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-5 py-3 font-semibold text-primary transition-colors hover:bg-violet-50"><Mail className="h-5 w-5" />Send by Email</a>
                </div>
              </div>
            )}
          </form>
          </div>
          <aside className="relative min-h-[28rem] overflow-hidden rounded-3xl shadow-elevated">
            <img src={visual('crowther-street')} alt="Leaflets out for delivery on Crowther Street" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 space-y-3 bg-gradient-to-t from-violet-950/90 via-violet-950/60 to-transparent p-6 pt-24">
              <a href="tel:07473444003" className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-primary transition-colors hover:bg-violet-50"><Phone className="h-5 w-5" />07473 444003</a>
              <a href="https://wa.me/447429477541" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#1fb855]"><WhatsAppIcon className="h-5 w-5" />WhatsApp Us</a>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfoCards() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {contactCards.map((card, i) => {
            const Wrapper = card.action ? 'a' : 'div';
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 1, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 30 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Wrapper
                  {...(card.action ? { href: card.action } : {})}
                  className="flex gap-4 items-start rounded-2xl border border-violet-100 bg-white shadow-soft p-6 h-full transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-primary to-violet-600 text-white">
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
