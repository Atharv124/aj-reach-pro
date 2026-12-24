import { SectionScene } from '@/components/Visuals';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { designSamples, getUniqueCompanySamples, type SampleSize } from '@/lib/designSamples';
import { SampleSlideshow } from '@/components/ui/SampleSlideshow';
import { sampleAspect, samplePreviewWidth, sampleThumbWidth } from '@/lib/sampleAspect';

/** Every size drawn to the same scale, so customers can see how they compare. */
function SizeGuide({ active, onSelect }: { active: SampleSize; onSelect: (size: SampleSize) => void }) {
  return (
    <div className="mt-12 hidden items-end gap-5 lg:flex">
      {designSamples.map(({ id, dimensions }) => {
        // A4 Extended has no fixed measurements, so it takes the proportions of the client's own samples.
        const [width, height] = id === 'A4 Extended' ? [443, 210] : dimensions.match(/\d+/g)!.map(Number);
        const on = id === active;
        return (
          <button key={id} type="button" onClick={() => onSelect(id)} aria-pressed={on} aria-label={`Show ${id} designs`} className="group flex flex-col items-center gap-2">
            <span
              style={{ width: width * 0.36, height: height * 0.36 }}
              className={cn('block rounded-md border-2 transition-colors', on ? 'border-transparent bg-gradient-to-br from-primary to-violet-600 shadow-lg shadow-primary/25' : 'border-violet-200 bg-white group-hover:border-primary/50')}
            />
            <span className={cn('whitespace-nowrap text-xs font-semibold', on ? 'text-primary' : 'text-muted-foreground')}>{id}</span>
          </button>
        );
      })}
    </div>
  );
}

export function DesignServices() {
  const { ref, isInView } = useScrollAnimation();
  const [active, setActive] = useState<SampleSize>('A5');
  const activeTab = getUniqueCompanySamples(active);
  const aspect = sampleAspect[activeTab.layout];

  return (
    <section ref={ref} className="relative isolate py-20 bg-gradient-to-b from-background to-violet-50/30">
      <SectionScene name="leaflet-sheets" />
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Creative Design
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional Design Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Beautifully crafted designs across every leaflet size — built to capture attention and convert.
          </p>
        </motion.div>

        <div className="sticky top-24 sm:top-28 lg:top-[120px] z-30 mx-auto flex w-fit justify-center py-2 mb-5">
          <div className="inline-flex flex-wrap justify-center bg-violet-50 border border-violet-100 rounded-full p-1.5">
            {designSamples.map((tab) => (
              <Button
                variant="ghost"
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  'h-auto px-4 sm:px-7 py-2.5 text-sm sm:text-base font-semibold rounded-full transition-all',
                  active === tab.id
                    ? 'bg-gradient-to-r from-primary to-violet-600 text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.id}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${active}`}
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="min-w-0 md:pt-2"
            >
              <div className={cn('font-black bg-gradient-to-br from-primary to-violet-600 bg-clip-text text-transparent mb-3', active === 'A4 Extended' ? 'text-5xl sm:text-6xl' : 'text-6xl sm:text-7xl')}>
                {activeTab.id}
              </div>
              <p className="text-sm text-primary font-semibold mb-4 tracking-wide">{activeTab.dimensions}</p>
              <p className="text-foreground text-lg leading-relaxed mb-6">{activeTab.description}</p>
              <Button size="lg" className="shadow-elevated" asChild>
                <Link to="/contact#quote-request">
                  Request a Design Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <SizeGuide active={active} onSelect={setActive} />
            </motion.div>
          </AnimatePresence>

          <div className={cn('mx-auto w-full min-w-0 transition-[max-width] duration-300', samplePreviewWidth.design[active])}>
            <SampleSlideshow
              images={activeTab.examples}
              previewAspect={aspect.preview}
              thumbAspect={aspect.thumb}
              thumbClassName={sampleThumbWidth[activeTab.layout]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
