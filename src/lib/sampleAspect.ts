import type { SampleLayout } from './designSamples';

export const sampleAspect: Record<SampleLayout, { preview: string; thumb: string }> = {
  portrait: { preview: 'aspect-[148/210]', thumb: 'aspect-[148/210]' },
  wide: { preview: 'aspect-[25/12]', thumb: 'aspect-[25/12]' },
  landscape: { preview: 'aspect-[420/297]', thumb: 'aspect-[420/297]' },
};
