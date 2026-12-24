import { cn } from '@/lib/utils';

/** Light copies of the client's own photos, route maps and samples (public/visuals). */
export const visual = (name: string) => `/visuals/${name}.webp`;

/** A GPS route map shown on a phone, the way distributors record it. */
export function PhoneMap({ name, alt = 'GPS-tracked leaflet distribution route map', className }: { name: string; alt?: string; className?: string }) {
  return (
    <div className={cn('rounded-[2rem] bg-slate-900 p-2 shadow-2xl shadow-violet-900/30 ring-1 ring-white/20', className)}>
      <img src={visual(name)} alt={alt} className="aspect-[103/160] w-full rounded-[1.55rem] object-cover" />
    </div>
  );
}

/** Quiet illustrated page-banner background, faded behind the text so the words stay clear. */
export function HeroScene({ name = 'street-map' }: { name?: 'street-map' | 'leaflet-sheets' }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <img src={`/visuals/${name}.svg`} alt="" className="h-full w-full object-cover" />
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_50%,rgba(250,248,255,0.96)_45%,rgba(250,248,255,0.55)_100%)] ${name === 'leaflet-sheets' ? 'md:bg-[radial-gradient(ellipse_56%_120%_at_50%_50%,rgba(250,248,255,0.98)_60%,rgba(250,248,255,0.12)_100%)]' : 'md:bg-[radial-gradient(ellipse_52%_80%_at_50%_50%,rgba(250,248,255,0.97)_50%,rgba(250,248,255,0.12)_100%)]'}`} />
    </div>
  );
}

/** The same quiet illustrations for ordinary sections: they fill the side margins of wide screens only, so they never sit behind text. The section needs `relative isolate`. */
export function SectionScene({ name }: { name: 'street-map' | 'leaflet-sheets' | 'delivery-route' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] xl:block ${name === 'leaflet-sheets' ? 'opacity-60' : 'opacity-90'}`}>
      <img
        src={`/visuals/${name}.svg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover [mask-image:linear-gradient(to_right,black_calc(50%_-_46rem),transparent_calc(50%_-_35.5rem),transparent_calc(50%_+_35.5rem),black_calc(50%_+_46rem))]"
      />
    </div>
  );
}
