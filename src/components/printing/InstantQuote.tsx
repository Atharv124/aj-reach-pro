import { SectionScene } from '@/components/Visuals';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Ruler, Layers, FoldVertical, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppButton';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { designSamples, getUniqueCompanySamples, type SampleSize } from '@/lib/designSamples';
import { sampleAspect, samplePreviewWidth, sampleThumbWidth } from '@/lib/sampleAspect';
import { coverageAreas } from '@/lib/coverageAreas';
import { SampleSlideshow } from '@/components/ui/SampleSlideshow';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const sizes: SampleSize[] = designSamples.map((s) => s.id);
const quantities = [5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 100000];
const folds = ['No Fold', 'Half Fold', 'Tri-Fold', 'Z-Fold', 'Roll Fold', 'W-Fold'];
const PRINT_ONLY = 'Only Printing Required';
const AREA_PROMPT = 'Select Areas for Leaflet Distribution';
const areaOptions = [PRINT_ONLY, ...coverageAreas, 'Other area (I will specify)'];

const formatQty = (n: number) => `${n / 1000}k`;

const pill = (active: boolean) =>
  cn(
    'px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all',
    active ? 'border-primary bg-primary/10 text-primary' : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'
  );

export function InstantQuote() {
  const [size, setSize] = useState<SampleSize>('A5');
  const [qty, setQty] = useState(5000);
  const [fold, setFold] = useState('No Fold');
  const [area, setArea] = useState('');
  const samples = getUniqueCompanySamples(size);
  const aspect = sampleAspect[samples.layout];

  const waMessage = encodeURIComponent(
    `Hi A&J, I'd like a quote for:\n• Size: ${size}\n• Quantity: ${qty.toLocaleString('en-GB')} leaflets\n• Fold: ${fold}\n• Distribution: ${area || 'Not chosen yet'}`
  );

  return (
    <section id="instant-quote" className="isolate py-16 sm:py-20 bg-background relative overflow-hidden scroll-mt-24">
      <SectionScene name="street-map" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">Request Your Quote</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose your Size, Quantity, Fold and Distribution Areas — we will send you a Quote right away.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto rounded-3xl bg-card border border-blue-100 shadow-xl shadow-blue-900/5 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            <div className="min-w-0 p-6 sm:p-8 lg:p-10 space-y-7">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Ruler className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Size</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {sizes.map((s) => (
                    <button key={s} onClick={() => setSize(s)} className={pill(size === s)}>{s}</button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Quantity</h3>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {quantities.map((q) => (
                    <button key={q} onClick={() => setQty(q)} className={pill(qty === q)}>{formatQty(q)}</button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FoldVertical className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Fold</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {folds.map((f) => (
                    <button key={f} onClick={() => setFold(f)} className={cn(pill(fold === f), 'rounded-full px-4 py-2')}>{f}</button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Distribution Area</h3>
                </div>
                <Select value={area} onValueChange={setArea}>
                  <SelectTrigger className="h-12 rounded-xl" aria-label="Distribution Area">
                    <SelectValue placeholder={AREA_PROMPT} />
                  </SelectTrigger>
                  <SelectContent>
                    {areaOptions.map((a) => (
                      <SelectItem key={a} value={a}>{a}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button asChild size="lg" className="flex-1 rounded-xl font-bold">
                  <a href={`https://wa.me/447429477541?text=${waMessage}`} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="w-5 h-5 mr-1" /> Request a Quote
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="flex-1 rounded-xl font-bold border-2 border-primary text-primary">
                  <Link to="/contact#quote-request"><Mail className="w-5 h-5 mr-1" /> Request a Quote</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Your choices are added to the WhatsApp message for you — just press send.</p>
            </div>

            <div className="min-w-0 bg-blue-50/40 border-t lg:border-t-0 lg:border-l border-blue-100 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <p className="text-sm font-semibold text-primary mb-1">{size} examples</p>
              <p className="text-xs text-muted-foreground mb-4">{samples.dimensions}</p>
              <div className={cn('mx-auto w-full min-w-0 transition-[max-width] duration-300', samplePreviewWidth.quote[size])}>
                <SampleSlideshow images={samples.examples} previewAspect={aspect.preview} thumbAspect={aspect.thumb} thumbClassName={sampleThumbWidth[samples.layout]} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default InstantQuote;
