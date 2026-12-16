import { describe, expect, it } from 'vitest';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const srgb = [r, g, b].map((c) => {
    const channel = c / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexToRgb(hexA));
  const lumB = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('Contraste WCAG AA (Paleta Blue Spectrum e Tokens Visuais)', () => {
  const pairs: ReadonlyArray<{
    label: string;
    fg: string;
    bg: string;
    minRatio: number;
  }> = [
    // Textos sobre base Deep Blue (#09152D) e superfícies escuras
    { label: 'Cloud White sobre Deep Blue', fg: '#F8FAFF', bg: '#09152D', minRatio: 4.5 },
    { label: 'Ink Secondary sobre Deep Blue', fg: '#C5D3EC', bg: '#09152D', minRatio: 4.5 },
    { label: 'Ink Muted sobre Deep Blue', fg: '#98ADD4', bg: '#09152D', minRatio: 4.5 },
    { label: 'Ink Secondary sobre Surface 1', fg: '#C5D3EC', bg: '#0D1E3D', minRatio: 4.5 },
    { label: 'Ink Muted sobre Surface 1', fg: '#98ADD4', bg: '#0D1E3D', minRatio: 4.5 },
    { label: 'Accent Web Text sobre Deep Blue', fg: '#85B5FF', bg: '#09152D', minRatio: 4.5 },
    { label: 'Accent Social Text sobre Deep Blue', fg: '#CAB8FF', bg: '#09152D', minRatio: 4.5 },
    { label: 'Accent Aqua Text sobre Deep Blue', fg: '#6DE3F0', bg: '#09152D', minRatio: 4.5 },
    { label: 'Status Error sobre Surface 1', fg: '#FF8F8F', bg: '#0D1E3D', minRatio: 4.5 },

    // Botões e texto sobre o degradê oficial Blue Spectrum (#397BFF -> #9C7CFF -> #55D9E8)
    { label: 'Deep Blue sobre Electric Blue (início degradê)', fg: '#09152D', bg: '#397BFF', minRatio: 4.5 },
    { label: 'Deep Blue sobre Digital Violet (meio degradê)', fg: '#09152D', bg: '#9C7CFF', minRatio: 4.5 },
    { label: 'Deep Blue sobre Aqua Light (fim degradê)', fg: '#09152D', bg: '#55D9E8', minRatio: 4.5 },
    { label: 'Deep Blue sobre CTA Web (#5C96FF)', fg: '#09152D', bg: '#5C96FF', minRatio: 4.5 },
    { label: 'Deep Blue sobre CTA Social (#A78BFF)', fg: '#09152D', bg: '#A78BFF', minRatio: 4.5 },

    // Superfície clara pontual (Folha Editorial Cloud White #F8FAFF)
    { label: 'Deep Blue sobre Cloud White', fg: '#09152D', bg: '#F8FAFF', minRatio: 4.5 },
    { label: 'Texto secundário escuro sobre Cloud White', fg: '#293C63', bg: '#F8FAFF', minRatio: 4.5 },
    { label: 'Kicker azul escuro sobre Cloud White', fg: '#183FA5', bg: '#F8FAFF', minRatio: 4.5 },
  ];

  for (const pair of pairs) {
    it(`atende WCAG AA (>= ${pair.minRatio}:1) em: ${pair.label}`, () => {
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ratio).toBeGreaterThanOrEqual(pair.minRatio);
    });
  }
});
