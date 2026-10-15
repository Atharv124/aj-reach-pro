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
import map21 from '@/assets/routes/route-map-21.jpeg.asset.json';
import map22 from '@/assets/routes/route-map-22.jpeg.asset.json';
import map23 from '@/assets/routes/route-map-23.jpeg.asset.json';
import map24 from '@/assets/routes/route-map-24.jpeg.asset.json';
import map25 from '@/assets/routes/route-map-25.jpeg.asset.json';
import map26 from '@/assets/routes/route-map-26.jpeg.asset.json';
import map27 from '@/assets/routes/route-map-27.jpeg.asset.json';
import map28 from '@/assets/routes/route-map-28.jpeg.asset.json';
import map29 from '@/assets/routes/route-map-29.jpeg.asset.json';
import map30 from '@/assets/routes/route-map-30.jpeg.asset.json';

export const routeMaps = [map01, map02, map03, map04, map05, map06, map07, map08, map09, map10, map11, map12, map13, map14, map15, map16, map17, map18, map19, map20, map21, map22, map23, map24, map25, map26, map27, map28, map29, map30].map((asset, index) => ({
  id: `route-${index + 1}`,
  label: `Route ${String(index + 1).padStart(2, '0')}`,
  src: asset.url,
}));
