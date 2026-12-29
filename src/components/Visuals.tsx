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
