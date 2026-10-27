import d01 from '@/assets/deliveries/delivery-1.webp.asset.json';
import d02 from '@/assets/deliveries/delivery-2.webp.asset.json';
import d03 from '@/assets/deliveries/delivery-3.webp.asset.json';
import d04 from '@/assets/deliveries/delivery-4.webp.asset.json';
import d05 from '@/assets/deliveries/delivery-5.webp.asset.json';
import d06 from '@/assets/deliveries/delivery-6.webp.asset.json';
import d07 from '@/assets/deliveries/delivery-7.webp.asset.json';
import d08 from '@/assets/deliveries/delivery-8.webp.asset.json';
import d09 from '@/assets/deliveries/delivery-9.webp.asset.json';
import d10 from '@/assets/deliveries/delivery-10.webp.asset.json';

export const deliveryPhotos = [d01, d02, d03, d04, d05, d06, d07, d08, d09, d10].map((asset, index) => ({
  id: `delivery-${index + 1}`,
  label: `Delivery ${String(index + 1).padStart(2, '0')}`,
  src: asset.url,
}));
