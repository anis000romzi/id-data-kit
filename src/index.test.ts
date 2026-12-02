import { describe, it, expect } from 'vitest';
import { formatRupiah } from './index';

describe('formatRupiah', () => {
  it('formats with dot separators', () => {
    // Intl uses a non-breaking space after "Rp", so normalize it for the assertion
    expect(formatRupiah(1500000).replace(/\s/g, ' ')).toBe('Rp 1.500.000');
  });
});
