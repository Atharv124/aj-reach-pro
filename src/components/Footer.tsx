import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Phone, Mail, ArrowRight, Facebook, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const footerLinks = {
  about: [
    { label: 'Our Story', href: '/#about' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Why Choose Us', href: '/#about' },
    { label: 'Trust & Results', href: '/#about' },
  ],
  menu: [
    { label: 'Home', href: '/' },
    { label: 'Distribution', href: '/distribution' },
    { label: 'Printing', href: '/printing' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Leaflet Design', href: '/printing' },
    { label: 'Leaflet Printing', href: '/printing' },
    { label: 'GPS-Tracked Delivery', href: '/distribution' },
    { label: 'Areas We Cover', href: '/distribution' },
  ],
};

export function Footer() {
  const { ref, isInView } = useScrollAnimation();
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thanks! We'll be in touch soon.");
    setEmail('');
  };

  return (
    <footer ref={ref} className="bg-background">
      {/* Subscribe row */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-10">
          <motion.div
            className="grid md:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-2">Subscribe</h3>
              <p className="text-muted-foreground">
                Get leaflet marketing tips, free design offers and local distribution updates straight to your inbox.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Write Email"
                className="flex-1 h-14 px-5 bg-muted/40 text-foreground placeholder:text-muted-foreground rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="h-14 w-14 bg-primary text-primary-foreground rounded-r-md flex items-center justify-center hover:bg-primary/90 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main columns */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">A&amp;J DISTRIBUTION</h2>
            <p className="text-primary font-semibold mt-2">Design. Print. Deliver.</p>
            <div className="w-16 h-px bg-border my-5" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Professional leaflet design, printing and GPS-tracked door-to-door distribution across Lancashire and the North-West of England.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://wa.me/447473444003"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-bold text-foreground mb-5">About</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold text-foreground mb-5">Menu</h4>
            <ul className="space-y-3">
              {footerLinks.menu.map((link) => (
                <li key={link.label} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-5">Contact</h4>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> Call:
                </p>
                <a href="tel:07473444003" className="text-muted-foreground hover:text-primary transition-colors">
                  07473 444003
                </a>
              </div>
              <div>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" /> Email:
                </p>
                <a
                  href="mailto:info@ajdistribution.co.uk"
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  info@ajdistribution.co.uk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Thank you banner */}
        <motion.div
          className="mt-12 border border-border rounded-md py-5 px-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-foreground font-medium">
            Thank you for choosing A&amp;J Distribution — your local leaflet marketing partner.
          </p>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="bg-foreground">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-4 text-background/70">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <span className="text-background/30">|</span>
            <a href="/#about" className="hover:text-background transition-colors">Our Story</a>
            <span className="text-background/30">|</span>
            <a href="/distribution" className="hover:text-background transition-colors">What We Do</a>
          </div>
          <p className="text-background/60">
            © {currentYear} A&amp;J Distribution. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
