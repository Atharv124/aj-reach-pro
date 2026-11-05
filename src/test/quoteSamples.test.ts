import { describe, expect, it } from 'vitest';
import { getUniqueCompanySamples, getSamples } from '@/lib/designSamples';

describe('company examples across quote and design size galleries', () => {
  it('keeps one image per company in each size without deleting source samples', () => {
    expect(getUniqueCompanySamples('A5').examples.map((example) => example.alt)).toEqual([
      'A5 leaflet — MA Carpets & Flooring front',
      'A5 leaflet — BMT Tyres',
      'A5 leaflet — Clitheroe Mosque Open Day',
      'A5 leaflet — Furniture Delight front',
      'A5 leaflet — Right Carpets & Wood Floors page 1',
      'A5 leaflet — Lancashire Floors front',
      'A5 leaflet — takeaway special offers page 1',
    ]);
    expect(getUniqueCompanySamples('A4').examples).toHaveLength(1);
    expect(getUniqueCompanySamples('A4 Extended').examples).toHaveLength(4);
    expect(getUniqueCompanySamples('A3').examples).toHaveLength(10);
    expect(getSamples('A5').examples).toHaveLength(12);
    expect(getSamples('A4').examples).toHaveLength(2);
    expect(getSamples('A4 Extended').examples).toHaveLength(8);
    expect(getSamples('A3').examples).toHaveLength(18);
  });
});