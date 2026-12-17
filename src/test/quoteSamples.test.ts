import { describe, expect, it } from 'vitest';
import { designSamples, getUniqueCompanySamples, getSamples, posterSamples } from '@/lib/designSamples';

describe('company examples across quote and design size galleries', () => {
  it('keeps one image per company in each size without deleting source samples', () => {
    expect(getUniqueCompanySamples('A5').examples.map((example) => example.company)).toEqual([
      'MA Carpets & Flooring',
      'Clitheroe Mosque Open Day',
      'Wigan Road Pharmacy',
      'Furniture Delight',
      'Right Carpets & Wood Floors',
      'Lancashire Floors',
      'BMT Tyres',
    ]);
    expect(getUniqueCompanySamples('A4').examples).toHaveLength(5);
    expect(getUniqueCompanySamples('A4 Extended').examples).toHaveLength(4);
    expect(getUniqueCompanySamples('A3').examples).toHaveLength(9);
    // Every file the client supplied per size folder is kept.
    expect(getSamples('A5').examples).toHaveLength(12);
    expect(getSamples('A4').examples).toHaveLength(9);
    expect(getSamples('A4 Extended').examples).toHaveLength(8);
    expect(getSamples('A3').examples).toHaveLength(16);
  });

  it('shows the client posters in the printing showcase', () => {
    expect(posterSamples).toHaveLength(7);
    expect(new Set(posterSamples.map((p) => p.src)).size).toBe(7);
  });

  it('never repeats an image or a business across sizes', () => {
    const srcs = designSamples.flatMap((g) => g.examples.map((e) => e.src));
    expect(new Set(srcs).size).toBe(srcs.length);
    const companies = designSamples.flatMap((g) => [...new Set(g.examples.map((e) => e.company))]);
    expect(new Set(companies).size).toBe(companies.length);
  });

  it('never shows the takeaway offer posters in A5', () => {
    expect(getSamples('A5').examples.some((e) => /takeaway/i.test(e.alt))).toBe(false);
  });
});
