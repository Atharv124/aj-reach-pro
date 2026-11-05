import a4LittleIndia from '@/assets/a4-little-india.webp.asset.json';
import a4Mimi from '@/assets/a4-mimi.webp.asset.json';
import a4SimpleStar from '@/assets/a4-simple-star.webp.asset.json';
import a4KoolKids from '@/assets/a4-kool-kids.webp.asset.json';
import a4Graberz from '@/assets/a4-graberz.webp.asset.json';
import a4PharmacyNew from '@/assets/a4-pharmacy-new.webp.asset.json';
import a4FurnitureNew from '@/assets/a4-furniture-new.webp.asset.json';
import a4RightCarpetsNew from '@/assets/a4-right-carpets-new.webp.asset.json';
import a4LancashireNew from '@/assets/a4-lancashire-floors-new.webp.asset.json';
import a5Mosque from '@/assets/a5-sample-mosque.jpg.asset.json';
import a5CarpetsFront from '@/assets/a5-sample-carpets-front.jpg.asset.json';
import a5Tyres from '@/assets/a5-sample-tyres.jpg.asset.json';
import a5CarpetsBack from '@/assets/a5-sample-carpets-back.jpg.asset.json';
import a4Takeaway1 from '@/assets/a4-takeaway-1.jpg.asset.json';
import a4Takeaway2 from '@/assets/a4-takeaway-2.jpg.asset.json';
import extendedAudley1 from '@/assets/a4-extended-audley_1.webp.asset.json';
import extendedAudley2 from '@/assets/a4-extended-audley_2.webp.asset.json';
import extendedFoodies1 from '@/assets/a4-extended-foodies_a4_ex_1.webp.asset.json';
import extendedFoodies2 from '@/assets/a4-extended-foodies_a4_ex_2.webp.asset.json';
import extendedDixyland1 from '@/assets/a4-extended-dixyland_a4_ex_1.webp.asset.json';
import extendedDixyland2 from '@/assets/a4-extended-dixyland_a4_ex_2.webp.asset.json';
import extendedChesters1 from '@/assets/a4-extended-chesters_a4_ex_1.webp.asset.json';
import extendedChesters2 from '@/assets/a4-extended-chesters_a4_ex_2.webp.asset.json';
import a3Grovebite1 from '@/assets/a3-grovebite-1.jpg.asset.json';
import a3Grovebite2 from '@/assets/a3-grovebite-2.jpg.asset.json';
import a3Eddys1 from '@/assets/a3-eddys-1.webp.asset.json';
import a3Eddys2 from '@/assets/a3-eddys-2.jpg.asset.json';
import a3CubeBury1 from '@/assets/a3-cube-bury-1.webp.asset.json';
import a3CubeBury2 from '@/assets/a3-cube-bury-2.webp.asset.json';
import a3Amigos1 from '@/assets/a3-amigos-1.jpg.asset.json';
import a3Amigos2 from '@/assets/a3-amigos-2.jpg.asset.json';
import a3Frankies from '@/assets/a3-frankies-2.jpg.asset.json';
import a3Jamies1 from '@/assets/a3-jamies-1.webp.asset.json';
import a3Jamies2 from '@/assets/a3-jamies-2.webp.asset.json';
import a3Yummy1 from '@/assets/a3-yummy-1.webp.asset.json';
import a3Yummy2 from '@/assets/a3-yummy-2.webp.asset.json';
import a3Xeenaz1 from '@/assets/a3-xeenaz-1.webp.asset.json';
import a3Xeenaz2 from '@/assets/a3-xeenaz-2.webp.asset.json';
import a3Krunchys1 from '@/assets/a3-krunchys-1.webp.asset.json';
import a3Krunchys2 from '@/assets/a3-krunchys-2.webp.asset.json';
import a3Chesters2 from '@/assets/a3-chesters-2.webp.asset.json';

export type SampleSize = 'A5' | 'A4' | 'A4 Extended' | 'A3';
export type SampleLayout = 'portrait' | 'wide' | 'landscape';
export interface SampleGroup {
  id: SampleSize;
  dimensions: string;
  description: string;
  layout: SampleLayout;
  examples: { src: string; alt: string }[];
}

// A5 holds only client-confirmed A5 leaflets; A4 holds only the A4 set the client supplied. Takeaway offer pages are posters.
export const designSamples: SampleGroup[] = [
  {
    id: 'A5',
    dimensions: '148 × 210 mm',
    description: 'Compact and cost-effective — the most popular leaflet size for door-to-door distribution and direct mail campaigns.',
    layout: 'portrait',
    examples: [
      { src: a5CarpetsFront.url, alt: 'A5 leaflet — MA Carpets & Flooring front' },
      { src: a5Tyres.url, alt: 'A5 leaflet — BMT Tyres' },
      { src: a5CarpetsBack.url, alt: 'A5 leaflet — MA Carpets & Flooring back' },
      { src: a5Mosque.url, alt: 'A5 leaflet — Clitheroe Mosque Open Day' },
    ],
  },
  {
    id: 'A4',
    dimensions: '210 × 297 mm',
    description: 'Versatile and professional leaflets — ideal for menus, service lists, offers and detailed promotions, flat or folded.',
    layout: 'portrait',
    examples: [
      { src: a4PharmacyNew.url, alt: 'A4 leaflet — Wigan Road Pharmacy' },
      { src: a4FurnitureNew.url, alt: 'A4 leaflet — Furniture Delight' },
      { src: a4RightCarpetsNew.url, alt: 'A4 leaflet — Right Carpets & Wood Floors' },
      { src: a4LancashireNew.url, alt: 'A4 leaflet — Lancashire Floors' },
      { src: a4Graberz.url, alt: 'A4 leaflet — Graberz' },
      { src: a4LittleIndia.url, alt: 'A4 leaflet — Little India' },
      { src: a4Mimi.url, alt: 'A4 leaflet — Mimi' },
      { src: a4SimpleStar.url, alt: 'A4 leaflet — Simple Star' },
      { src: a4KoolKids.url, alt: 'A4 leaflet — Kool Kids' },
    ],
  },
  {
    id: 'A4 Extended',
    dimensions: 'Extended A4, multi-panel',
    description: 'Extended leaflet designs with room for full menus, special offers and detailed service lists across multiple fold panels.',
    layout: 'wide',
    examples: [
      { src: extendedAudley1.url, alt: 'A4 Extended menu — Naafiah Audley outer panels' },
      { src: extendedAudley2.url, alt: 'A4 Extended menu — Naafiah Audley inner panels' },
      { src: extendedFoodies1.url, alt: 'A4 Extended menu — Foodie’s Paradise outer panels' },
      { src: extendedFoodies2.url, alt: 'A4 Extended menu — Foodie’s Paradise inner panels' },
      { src: extendedDixyland1.url, alt: 'A4 Extended menu — Dixyland outer panels' },
      { src: extendedDixyland2.url, alt: 'A4 Extended menu — Dixyland inner panels' },
      { src: extendedChesters1.url, alt: 'A4 Extended menu — Chesters outer panels' },
      { src: extendedChesters2.url, alt: 'A4 Extended menu — Chesters inner panels' },
    ],
  },
  {
    id: 'A3',
    dimensions: '297 × 420 mm',
    description: 'Our largest leaflet format — maximum space for menus, multi-offer layouts and folded campaigns that really stand out on the doormat.',
    layout: 'landscape',
    examples: [
      { src: a3Grovebite1.url, alt: 'A3 leaflet — Grovebite outer panels' },
      { src: a3Grovebite2.url, alt: 'A3 leaflet — Grovebite inner panels' },
      { src: a3Eddys1.url, alt: 'A3 leaflet — Eddy’s Chicken & Pizza outer panels' },
      { src: a3Eddys2.url, alt: 'A3 leaflet — Eddy’s Chicken & Pizza inner panels' },
      { src: a3CubeBury1.url, alt: 'A3 leaflet — Cube Desserts Bury outer panels' },
      { src: a3CubeBury2.url, alt: 'A3 leaflet — Cube Desserts Bury inner panels' },
      { src: a3Amigos1.url, alt: 'A3 leaflet — Amigos Chorley outer panels' },
      { src: a3Amigos2.url, alt: 'A3 leaflet — Amigos Chorley menu panels' },
      { src: a3Frankies.url, alt: 'A3 leaflet — Frankies meal deals' },
      { src: a3Jamies1.url, alt: 'A3 leaflet — Jamie’s Leigh cover' },
      { src: a3Jamies2.url, alt: 'A3 leaflet — Jamie’s Leigh menu' },
      { src: a3Yummy1.url, alt: 'A3 leaflet — Yummy Yummy Italia cover' },
      { src: a3Yummy2.url, alt: 'A3 leaflet — Yummy Yummy Italia menu' },
      { src: a3Xeenaz1.url, alt: 'A3 leaflet — Xeenaz Kebab and Pizza cover' },
      { src: a3Xeenaz2.url, alt: 'A3 leaflet — Xeenaz Kebab and Pizza menu' },
      { src: a3Krunchys1.url, alt: 'A3 leaflet — Krunchy’s pizza menu' },
      { src: a3Krunchys2.url, alt: 'A3 leaflet — Krunchy’s burgers and buckets' },
      { src: a3Chesters2.url, alt: 'A3 leaflet — Chesters full menu' },
    ],
  },
];

// Takeaway special-offer pages are posters, shown only in the printing showcase.
export const posterSamples = [
  { src: a4Takeaway1.url, alt: 'Poster — takeaway special offers' },
  { src: a4Takeaway2.url, alt: 'Poster — takeaway meal deals' },
];

export const getSamples = (id: SampleSize) => designSamples.find((g) => g.id === id) ?? designSamples[0];

// Retain supplied source samples while showing only one per business in size galleries.
export function getUniqueCompanySamples(id: SampleSize): SampleGroup {
  const group = getSamples(id);
  const seen = new Set<string>();
  return {
    ...group,
    examples: group.examples.filter(({ alt }) => {
      const company = alt.split(' — ')[1]
        .replace(/ (front|back|page \d+|outer panels|inner panels|menu panels|cover|full menu|meal deals|pizza menu|burgers and buckets|menu)$/, '')
        .trim().toLowerCase();
      if (seen.has(company)) return false;
      seen.add(company);
      return true;
    }),
  };
}
