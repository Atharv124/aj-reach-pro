import type { SampleLayout, SampleSize } from './designSamples';

export const sampleAspect: Record<SampleLayout, { preview: string; thumb: string }> = {
  portrait: { preview: 'aspect-[148/210]', thumb: 'aspect-[148/210]' },
  wide: { preview: 'aspect-[25/12]', thumb: 'aspect-[25/12]' },
  landscape: { preview: 'aspect-[420/297]', thumb: 'aspect-[420/297]' },
};

// Landscape samples get wide thumbnail buttons so they are easy to see and tap.
export const sampleThumbWidth: Record<SampleLayout, string> = {
  portrait: 'w-14 sm:w-16',
  wide: 'w-36 sm:w-44',
  landscape: 'w-32 sm:w-40',
};

// A5 is shown at its true scale next to A4 (148/210 ≈ 71% of the width), so the two sizes look different.
export const samplePreviewWidth: Record<'design' | 'quote', Record<SampleSize, string>> = {
  design: { A5: 'max-w-[min(16rem,30vh)]', A4: 'max-w-[min(22rem,42vh)]', 'A4 Extended': 'max-w-xl', A3: 'max-w-xl' },
  quote: { A5: 'max-w-[min(14rem,28vh)]', A4: 'max-w-[min(20rem,40vh)]', 'A4 Extended': 'max-w-lg', A3: 'max-w-lg' },
};
