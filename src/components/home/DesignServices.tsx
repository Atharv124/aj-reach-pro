import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { CreditCard, FileText, Image, BookOpen, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const services = [
  {
    icon: CreditCard,
    title: 'Business Cards',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
  },
  {
    icon: FileText,
    title: 'Flyers & Brochures',
    image: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=800&q=80',
  },
  {
    icon: Image,
    title: 'Posters & Banners',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    icon: BookOpen,
    title: 'Menu Design',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
  },
];

export function DesignServices() {
  const { ref, isInView } = useScrollAnimation();
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-background to-violet-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Creative Design
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From concept to creation, we design materials that capture your brand's essence and connect with your audience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-elevated transition-all duration-300 text-center flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                {service.title}
              </h3>
              <div className="mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedService(service)}
                  className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  See Examples
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Example Image Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedService?.title} Example
          </DialogTitle>
          {selectedService && (
            <div className="relative">
              <div className="p-6 border-b border-border">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-3">
                  <selectedService.icon className="w-6 h-6 text-primary" />
                  {selectedService.title}
                </h3>
              </div>
              <div className="p-6">
                <img
                  src={selectedService.image}
                  alt={`${selectedService.title} example`}
                  className="w-full h-auto rounded-lg object-cover max-h-[500px]"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
