import { describe, expect, it } from 'vitest';
import { designSamples, getUniqueCompanySamples, getSamples } from '@/lib/designSamples';

describe('company examples across quote and design size galleries', () => {
  it('keeps one image per company in each size without deleting source samples', () => {
    expect(getUniqueCompanySamples('A5').examples.map((example) => example.company)).toEqual([
      'MA Carpets & Flooring',
      'Clitheroe Mosque Open Day',
    ]);
    expect(getUniqueCompanySamples('A4').examples).toHaveLength(6);
    expect(getUniqueCompanySamples('A4 Extended').examples).toHaveLength(2);
    expect(getUniqueCompanySamples('A3').examples).toHaveLength(14);
    // Every file the client supplied per size folder is kept.
    expect(getSamples('A5').examples).toHaveLength(3);
    expect(getSamples('A4').examples).toHaveLength(10);
    expect(getSamples('A4 Extended').examples).toHaveLength(4);
    expect(getSamples('A3').examples).toHaveLength(28);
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
