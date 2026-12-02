import { describe, it, expect } from 'vitest';
import { formatRupiah, numberToIndonesianWords } from './index';

describe('formatRupiah', () => {
  it('formats with dot separators', () => {
    // Intl uses a non-breaking space after "Rp", so normalize it for the assertion
    expect(formatRupiah(1500000).replace(/\s/g, ' ')).toBe('Rp 1.500.000');
  });
});

describe('numberToIndonesianWords', () => {
  it.each([
    [0, 'nol'],
    [1, 'satu'],
    [9, 'sembilan'],
    [10, 'sepuluh'],
    [11, 'sebelas'],
    [19, 'sembilan belas'],
    [20, 'dua puluh'],
    [21, 'dua puluh satu'],
    [99, 'sembilan puluh sembilan'],
    [100, 'seratus'],
    [101, 'seratus satu'],
    [110, 'seratus sepuluh'],
    [111, 'seratus sebelas'],
    [200, 'dua ratus'],
    [999, 'sembilan ratus sembilan puluh sembilan'],
    [1000, 'seribu'],
    [1001, 'seribu satu'],
    [1100, 'seribu seratus'],
    [2000, 'dua ribu'],
    [11000, 'sebelas ribu'],
    [100000, 'seratus ribu'],
    [101000, 'seratus satu ribu'],
    [250000, 'dua ratus lima puluh ribu'],
    [1000000, 'satu juta'],
    [1001000, 'satu juta seribu'],
    [2500000, 'dua juta lima ratus ribu'],
    [1000000000, 'satu miliar'],
    [
      1234567890,
      'satu miliar dua ratus tiga puluh empat juta lima ratus enam puluh tujuh ribu delapan ratus sembilan puluh',
    ],
    [1000000000000, 'satu triliun'],
    [1000000000000000, 'satu kuadriliun'],
  ])('%i -> %s', (input, expected) => {
    expect(numberToIndonesianWords(input)).toBe(expected);
  });

  it('handles negative numbers', () => {
    expect(numberToIndonesianWords(-5)).toBe('minus lima');
    expect(numberToIndonesianWords(-1000)).toBe('minus seribu');
  });

  it('has no leading, trailing or double spaces', () => {
    for (const n of [20, 100, 1000, 250000, 1000000, 1000000000]) {
      const words = numberToIndonesianWords(n);
      expect(words).toBe(words.trim());
      expect(words).not.toMatch(/\s{2,}/);
    }
  });

  it('supports Title Case output', () => {
    expect(numberToIndonesianWords(250000, { titleCase: true })).toBe(
      'Dua Ratus Lima Puluh Ribu',
    );
  });

  it('rejects non-integers and unsafe integers', () => {
    expect(() => numberToIndonesianWords(1.5)).toThrow(RangeError);
    expect(() => numberToIndonesianWords(NaN)).toThrow(RangeError);
    expect(() => numberToIndonesianWords(Infinity)).toThrow(RangeError);
    expect(() => numberToIndonesianWords(Number.MAX_SAFE_INTEGER + 1)).toThrow(
      RangeError,
    );
  });
});
