import { MapPin, Phone, Mail, Globe } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Leaflet Distribution', href: '/distribution' },
    { label: 'Printing Services', href: '/printing' },
    { label: 'Graphic Design', href: '/printing' },
    { label: 'Pricing', href: '/pricing' },
  ],
  company: [
    { label: 'About Us', href: '/#about' },
    { label: 'Areas We Cover', href: '/areas' },
    { label: 'Contact', href: '/contact' },
  ],
  areas: [
    'Manchester',
    'Preston',
    'Blackpool',
    'Salford',
    'Burnley',
    'Bolton',
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A&J</span>
              </div>
              <div>
                <span className="font-bold text-lg text-background">A&J Distribution</span>
              </div>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              Professional leaflet distribution, printing, and design services across the North-West of England.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:07473444003" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Phone className="w-4 h-4" />
                07473 444003
              </a>
              <a href="mailto:info@ajdistribution.co.uk" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Mail className="w-4 h-4" />
                info@ajdistribution.co.uk
              </a>
              <div className="flex items-center gap-2 text-background/70">
                <MapPin className="w-4 h-4" />
                Blackburn, Lancashire, BB2 3RY
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-background mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-background mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-semibold text-background mb-6">Areas We Cover</h4>
            <ul className="space-y-3">
              {footerLinks.areas.map((area) => (
                <li key={area} className="text-background/70">
                  {area}
                </li>
              ))}
              <li>
                <a
                  href="/areas"
                  className="text-primary hover:underline text-sm"
                >
                  View all areas →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {currentYear} A&J Distribution. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-background/50 text-sm">
            <Globe className="w-4 h-4" />
            <a href="https://www.ajdistribution.co.uk" className="hover:text-background transition-colors">
              www.ajdistribution.co.uk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
