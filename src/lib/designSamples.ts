import a4Takeaway1 from '@/assets/a4-takeaway-1.jpg.asset.json';
import a4Takeaway2 from '@/assets/a4-takeaway-2.jpg.asset.json';

export type SampleSize = 'A5' | 'A4' | 'A4 Extended' | 'A3';
export type SampleLayout = 'portrait' | 'wide' | 'landscape';
export interface SampleImage { src: string; alt: string; company: string }
export interface SampleGroup {
  id: SampleSize;
  dimensions: string;
  description: string;
  layout: SampleLayout;
  examples: SampleImage[];
}

// Each size holds exactly the files the client supplied in that size's folder (public/samples/<size>/).
// Every business's sides are kept, but galleries show one image per business (see getUniqueCompanySamples).
const s = (folder: string, file: string, company: string, part?: string): SampleImage => ({
  src: `/samples/${folder}/${file}.webp`,
  alt: `${company}${part ? ` (${part})` : ''}`,
  company,
});

export const designSamples: SampleGroup[] = [
  {
    id: 'A5',
    dimensions: '148 × 210 mm',
    description: 'Compact and cost-effective — the most popular leaflet size for door-to-door distribution and direct mail campaigns.',
    layout: 'portrait',
    examples: [
      s('a5', 'ma-carpets-front', 'MA Carpets & Flooring', 'front'),
      s('a5', 'ma-carpets-back', 'MA Carpets & Flooring', 'back'),
      s('a5', 'clitheroe-mosque', 'Clitheroe Mosque Open Day'),
    ],
  },
  {
    id: 'A4',
    dimensions: '210 × 297 mm',
    description: 'Versatile and professional leaflets — ideal for menus, service lists, offers and detailed promotions, flat or folded.',
    layout: 'portrait',
    examples: [
      s('a4', 'wigan-road-pharmacy-1', 'Wigan Road Pharmacy', 'front'),
      s('a4', 'wigan-road-pharmacy-2', 'Wigan Road Pharmacy', 'back'),
      s('a4', 'furniture-delight-front', 'Furniture Delight', 'front'),
      s('a4', 'furniture-delight-back', 'Furniture Delight', 'back'),
      s('a4', 'right-carpets-1', 'Right Carpets & Wood Floors', 'front'),
      s('a4', 'right-carpets-2', 'Right Carpets & Wood Floors', 'back'),
      s('a4', 'lancashire-floors-1', 'Lancashire Floors', 'front'),
      s('a4', 'lancashire-floors-2', 'Lancashire Floors', 'back'),
      s('a4', 'bmt-tyres', 'BMT Tyres'),
      s('a4', 'graberz', 'Graberz'),
    ],
  },
  {
    id: 'A4 Extended',
    dimensions: 'Extended A4, multi-panel',
    description: 'Extended leaflet designs with room for full menus, special offers and detailed service lists across multiple fold panels.',
    layout: 'landscape',
    examples: [
      s('a4-extended', 'kool-kids-1', 'Kool Kids Out of School', 'outside'),
      s('a4-extended', 'kool-kids-2', 'Kool Kids Out of School', 'inside'),
      s('a4-extended', 'little-india-1', 'Little India', 'outside'),
      s('a4-extended', 'little-india-2', 'Little India', 'inside'),
    ],
  },
  {
    id: 'A3',
    dimensions: '297 × 420 mm',
    description: 'Our largest leaflet format — maximum space for menus, multi-offer layouts and folded campaigns that really stand out on the doormat.',
    layout: 'landscape',
    examples: [
      s('a3', 'grovebite-1', 'Grovebite', 'outside'),
      s('a3', 'grovebite-2', 'Grovebite', 'inside'),
      s('a3', 'eddys-1', 'Eddy’s Chicken & Pizza', 'outside'),
      s('a3', 'eddys-2', 'Eddy’s Chicken & Pizza', 'inside'),
      s('a3', 'cube-bury-1', 'Cube Desserts Bury', 'outside'),
      s('a3', 'cube-bury-2', 'Cube Desserts Bury', 'inside'),
      s('a3', 'frankies-1', 'Frankies', 'outside'),
      s('a3', 'frankies-2', 'Frankies', 'inside'),
      s('a3', 'jamies-1', 'Jamie’s Leigh', 'outside'),
      s('a3', 'jamies-2', 'Jamie’s Leigh', 'inside'),
      s('a3', 'xeenaz-1', 'Xeenaz Kebab and Pizza', 'outside'),
      s('a3', 'xeenaz-2', 'Xeenaz Kebab and Pizza', 'inside'),
      s('a3', 'chesters-a3-1', 'Chesters', 'outside'),
      s('a3', 'chesters-a3-2', 'Chesters', 'inside'),
      s('a3', 'chesters-super-offer-1', 'Chesters', 'Super Offer outside'),
      s('a3', 'chesters-super-offer-2', 'Chesters', 'Super Offer inside'),
      s('a3', 'yummy-yummy-italia', 'Yummy Yummy Italia'),
      s('a3', 'krunchys', 'Krunchy’s'),
      s('a3', 'mimi-1', 'Mi-Mi’s', 'outside'),
      s('a3', 'mimi-2', 'Mi-Mi’s', 'inside'),
      s('a3', 'simple-star-1', 'Simple Star', 'outside'),
      s('a3', 'simple-star-2', 'Simple Star', 'inside'),
      s('a3', 'naafiah-audley-1', 'Naafiah Audley', 'outside'),
      s('a3', 'naafiah-audley-2', 'Naafiah Audley', 'inside'),
      s('a3', 'foodies-paradise-1', 'Foodie’s Paradise', 'outside'),
      s('a3', 'foodies-paradise-2', 'Foodie’s Paradise', 'inside'),
      s('a3', 'dixyland-1', 'Dixyland Chicken and Ribs', 'outside'),
      s('a3', 'dixyland-2', 'Dixyland Chicken and Ribs', 'inside'),
    ],
  },
];

// Takeaway special-offer pages are posters, shown only in the printing showcase.
export const posterSamples = [
  { src: a4Takeaway1.url, alt: 'Poster — takeaway special offers' },
  { src: a4Takeaway2.url, alt: 'Poster — takeaway meal deals' },
];

export const getSamples = (id: SampleSize) => designSamples.find((g) => g.id === id) ?? designSamples[0];

// The client wants no duplicates: each gallery shows one image (the first listed) per business.
export function getUniqueCompanySamples(id: SampleSize): SampleGroup {
  const group = getSamples(id);
  const seen = new Set<string>();
  return {
    ...group,
    examples: group.examples.filter(({ company }) => !seen.has(company) && !!seen.add(company)),
  };
}
