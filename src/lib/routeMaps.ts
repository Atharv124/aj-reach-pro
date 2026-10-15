import map01 from '@/assets/routes/route-map-01.jpeg.asset.json';
import map02 from '@/assets/routes/route-map-02.jpeg.asset.json';
import map03 from '@/assets/routes/route-map-03.jpeg.asset.json';
import map04 from '@/assets/routes/route-map-04.jpeg.asset.json';
import map05 from '@/assets/routes/route-map-05.jpeg.asset.json';
import map06 from '@/assets/routes/route-map-06.jpeg.asset.json';
import map07 from '@/assets/routes/route-map-07.jpeg.asset.json';
import map08 from '@/assets/routes/route-map-08.jpeg.asset.json';
import map09 from '@/assets/routes/route-map-09.jpeg.asset.json';
import map10 from '@/assets/routes/route-map-10.jpeg.asset.json';
import map11 from '@/assets/routes/route-map-11.jpeg.asset.json';
import map12 from '@/assets/routes/route-map-12.jpeg.asset.json';
import map13 from '@/assets/routes/route-map-13.jpeg.asset.json';
import map14 from '@/assets/routes/route-map-14.jpeg.asset.json';
import map15 from '@/assets/routes/route-map-15.jpeg.asset.json';
import map16 from '@/assets/routes/route-map-16.jpeg.asset.json';
import map17 from '@/assets/routes/route-map-17.jpeg.asset.json';
import map18 from '@/assets/routes/route-map-18.jpeg.asset.json';
import map19 from '@/assets/routes/route-map-19.jpeg.asset.json';
import map20 from '@/assets/routes/route-map-20.jpeg.asset.json';

export const routeMaps = [map01, map02, map03, map04, map05, map06, map07, map08, map09, map10, map11, map12, map13, map14, map15, map16, map17, map18, map19, map20].map((asset, index) => ({
  id: `route-${index + 1}`,
  label: `Route ${String(index + 1).padStart(2, '0')}`,
  src: asset.url,
}));
