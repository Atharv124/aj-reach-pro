import d01 from '@/assets/deliveries/delivery-1.webp.asset.json';
import d02 from '@/assets/deliveries/delivery-2.webp.asset.json';
import d03 from '@/assets/deliveries/delivery-3.webp.asset.json';
import d04 from '@/assets/deliveries/delivery-4.webp.asset.json';
import d05 from '@/assets/deliveries/delivery-5.webp.asset.json';
import d06 from '@/assets/deliveries/delivery-6.webp.asset.json';
import d07 from '@/assets/deliveries/delivery-7.webp.asset.json';
import d08 from '@/assets/deliveries/delivery-8.webp.asset.json';
import d09 from '@/assets/deliveries/delivery-9.webp.asset.json';

// Street-sign delivery photos supplied by the client (December 2026), shown first in the gallery.
const streetPhotos = [
  ['new-tong-field', 'New Tong Field'],
  ['redthorpe-close', 'Redthorpe Close'],
  ['abingdon-road', 'Abingdon Road'],
  ['clayton-close', 'Clayton Close'],
  ['ash-tree-walk', 'Ash Tree Walk'],
  ['crowther-street', 'Crowther Street'],
  ['lytton-street', 'Lytton Street'],
].map(([slug, street]) => ({ id: `street-${slug}`, label: street, src: `/deliveries/${slug}.webp` }));

// delivery-10 was an exact copy of delivery-5, so it is left out.
const earlierPhotos = [d01, d02, d03, d04, d05, d06, d07, d08, d09].map((asset, index) => ({
  id: `delivery-${index + 1}`,
  label: `Delivery ${String(index + 1).padStart(2, '0')}`,
  src: asset.url,
}));

export const deliveryPhotos = [...streetPhotos, ...earlierPhotos];

export const deliveryPhoto = (id: string) => {
  const photo = deliveryPhotos.find((p) => p.id === id);
  if (!photo) throw new Error(`Unknown delivery photo ${id}`);
  return photo;
};
