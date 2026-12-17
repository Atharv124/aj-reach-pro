import type { SampleLayout, SampleSize } from './designSamples';

export const sampleAspect: Record<SampleLayout, { preview: string; thumb: string }> = {
  portrait: { preview: 'aspect-[148/210]', thumb: 'aspect-[148/210]' },
  wide: { preview: 'aspect-[21/10]', thumb: 'aspect-[21/10]' },
  landscape: { preview: 'aspect-[420/297]', thumb: 'aspect-[420/297]' },
};

// Landscape samples get wide thumbnail buttons so they are easy to see and tap.
export const sampleThumbWidth: Record<SampleLayout, string> = {
  portrait: 'w-16 sm:w-20',
  wide: 'w-36 sm:w-44',
  landscape: 'w-32 sm:w-40',
};

// Each size is shown at the shape of the client's files: A5 portrait, A4 and A3 landscape, A4 Extended extra-wide.
export const samplePreviewWidth: Record<'design' | 'quote', Record<SampleSize, string>> = {
  design: { A5: 'max-w-[min(24rem,42vh)]', A4: 'max-w-xl', 'A4 Extended': 'max-w-xl', A3: 'max-w-xl' },
  quote: { A5: 'max-w-[min(21rem,42vh)]', A4: 'max-w-lg', 'A4 Extended': 'max-w-lg', A3: 'max-w-lg' },
};
