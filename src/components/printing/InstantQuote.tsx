import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calculator, Ruler, Layers, FoldVertical, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type SizeKey = 'A5' | 'A4' | 'A4_EXT' | 'A3';

const sizes: { key: SizeKey; label: string }[] = [
  { key: 'A5', label: 'A5' },
  { key: 'A4', label: 'A4' },
  { key: 'A4_EXT', label: 'A4 Extended' },
  { key: 'A3', label: 'A3' },
];

const quantities = [2500, 5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 100000];

const folds = ['Half Fold', 'Tri-fold', 'Z Fold', 'Roll Fold', 'W Fold'];

// Pricing table from A&J Leaflet Distribution & Printing
const priceTable: Record<number, Record<SizeKey, number>> = {
  2500: { A5: 115, A4: 235, A4_EXT: 300, A3: 315 },
  5000: { A5: 135, A4: 310, A4_EXT: 380, A3: 390 },
  10000: { A5: 180, A4: 420, A4_EXT: 500, A3: 580 },
  15000: { A5: 230, A4: 470, A4_EXT: 680, A3: 750 },
  20000: { A5: 290, A4: 550, A4_EXT: 825, A3: 930 },
  25000: { A5: 345, A4: 625, A4_EXT: 950, A3: 1125 },
  30000: { A5: 400, A4: 730, A4_EXT: 1115, A3: 1325 },
  40000: { A5: 500, A4: 915, A4_EXT: 1350, A3: 1700 },
  50000: { A5: 600, A4: 1095, A4_EXT: 1600, A3: 2050 },
  100000: { A5: 1095, A4: 1995, A4_EXT: 2995, A3: 3800 },
};

const formatQty = (n: number) => (n >= 1000 ? `${n / 1000}k` : `${n}`);

export function InstantQuote() {
  const [size, setSize] = useState<SizeKey>('A5');
  const [qty, setQty] = useState<number>(5000);
  const [fold, setFold] = useState<string>('Half Fold');

  const price = useMemo(() => priceTable[qty][size], [qty, size]);
  const perUnit = useMemo(() => (price / qty) * 100, [price, qty]);

  const waMessage = encodeURIComponent(
    `Hi A&J, I'd like a quote for:\n• Size: ${sizes.find(s => s.key === size)?.label}\n• Quantity: ${formatQty(qty)}\n• Fold: ${fold}\n\nIndicative price: £${price.toFixed(2)}`
  );

  return (
    <section id="instant-quote" className="py-16 sm:py-20 bg-background relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-soft border border-primary/10">
            <Calculator className="w-4 h-4" />
            Instant Quote
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Build Your Quote in Seconds
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select your size, quantity and fold — see your indicative price instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative rounded-3xl bg-white border border-blue-100 shadow-xl shadow-blue-900/5 overflow-hidden">
            <div className="relative grid lg:grid-cols-[1.5fr_1fr]">
              {/* Selectors */}
              <div className="p-6 sm:p-8 lg:p-10 space-y-7">
                {/* Size */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Ruler className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-foreground">Size</h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {sizes.map((s) => (
                      <button
                        key={s.key}
                        onClick={() => setSize(s.key)}
                        className={cn(
                          'px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all',
                          size === s.key
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-foreground">Quantity</h3>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {quantities.map((q) => (
                      <button
                        key={q}
                        onClick={() => setQty(q)}
                        className={cn(
                          'px-2 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all',
                          qty === q
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        {formatQty(q)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fold */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FoldVertical className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-foreground">Fold</h3>
                    <span className="text-xs text-muted-foreground">(optional)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {folds.map((f) => (
                      <button
                        key={f}
                        onClick={() => setFold(f)}
                        className={cn(
                          'px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all',
                          fold === f
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-transparent bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price card — Light Cobalt Minimal */}
              <div className="relative bg-blue-50/40 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-l border-blue-100">
                <div>
                  <div className="text-center mb-6">
                    <span className="text-[10px] font-bold tracking-[0.15em] text-blue-500 uppercase">Indicative Price</span>
                    <motion.div
                      key={`${size}-${qty}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-5xl sm:text-6xl font-extrabold text-blue-900 mt-2 tracking-tight tabular-nums"
                    >
                      £{price.toFixed(2)}
                    </motion.div>
                  </div>

                  <div className="space-y-0 mb-6">
                    <div className="flex justify-between items-center py-3.5 border-b border-blue-100">
                      <span className="text-slate-500 text-sm font-medium">Size</span>
                      <span className="text-slate-900 text-sm font-semibold">{sizes.find(s => s.key === size)?.label}</span>
                    </div>
                    <div className="flex justify-between items-center py-3.5 border-b border-blue-100">
                      <span className="text-slate-500 text-sm font-medium">Quantity</span>
                      <span className="text-slate-900 text-sm font-semibold">{formatQty(qty)} leaflets</span>
                    </div>
                    <div className="flex justify-between items-center py-3.5">
                      <span className="text-slate-500 text-sm font-medium">Fold</span>
                      <span className="text-slate-900 text-sm font-semibold">{fold}</span>
                    </div>
                  </div>

                  <div className="flex justify-center mb-6">
                    <div className="bg-blue-50 px-4 py-1.5 rounded-full">
                      <span className="text-blue-700 text-xs font-bold">Per unit: {perUnit.toFixed(2)}p</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
                  >
                    <a
                      href={`https://wa.me/447429477541?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Confirm on WhatsApp <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-all active:scale-[0.98]"
                  >
                    <Link to="/contact">Request Full Quote</Link>
                  </Button>
                  <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400 font-medium">
                    Prices are indicative. Final quote may vary based on artwork & finish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default InstantQuote;
