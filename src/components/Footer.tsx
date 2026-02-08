import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Leaflet Distribution', href: '/distribution' },
    { label: 'Printing Services', href: '/printing' },
    { label: 'Graphic Design', href: '/printing' },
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Footer() {
  const { ref, isInView } = useScrollAnimation();
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={ref} className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-6">
              <motion.div 
                className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-primary-foreground font-bold text-lg">A&J</span>
              </motion.div>
              <div>
                <span className="font-bold text-lg text-background">A&J Distribution</span>
              </div>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              Professional leaflet distribution, printing, and design services across the North-West of England.
            </p>
            <div className="space-y-3 text-sm">
              <motion.a 
                href="tel:07473444003" 
                className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
                whileHover={{ x: 5 }}
              >
                <Phone className="w-4 h-4" />
                07473 444003
              </motion.a>
              <motion.a 
                href="mailto:info@ajdistribution.co.uk" 
                className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-4 h-4" />
                info@ajdistribution.co.uk
              </motion.a>
              <motion.div 
                className="flex items-center gap-2 text-background/70"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-4 h-4" />
                Blackburn, Lancashire, BB2 3RY
              </motion.div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-background mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-background mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Areas */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-background mb-6">Areas We Cover</h4>
            <ul className="space-y-3">
              {footerLinks.areas.map((area, index) => (
                <motion.li 
                  key={area} 
                  className="text-background/70"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                >
                  {area}
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                <a
                  href="/areas"
                  className="text-primary hover:underline text-sm inline-block hover:translate-x-1 duration-200"
                >
                  View all areas →
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div 
          className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-background/50 text-sm">
            © {currentYear} A&J Distribution. All rights reserved.
          </p>
          <motion.div 
            className="flex items-center gap-2 text-background/50 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Globe className="w-4 h-4" />
            <a href="https://www.ajdistribution.co.uk" className="hover:text-background transition-colors">
              www.ajdistribution.co.uk
            </a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
