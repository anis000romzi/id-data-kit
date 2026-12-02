import { describe, it, expect } from 'vitest';
import { parseNIK } from './index';

describe('parseNIK birthDate', () => {
  it('reads a male birth date', () => {
    expect(parseNIK('3273010508950003')).toMatchObject({ valid: true, gender: 'M', birthDate: '1995-08-05' });
  });

  it('subtracts 40 from the day for women', () => {
    expect(parseNIK('3273014508950003')).toMatchObject({ valid: true, gender: 'F', birthDate: '1995-08-05' });
  });

  it('accepts Feb 29 in a leap year', () => {
    expect(parseNIK('3273012902000001')).toMatchObject({ valid: true, birthDate: '2000-02-29' });
  });

  it('rejects impossible dates', () => {
    expect(parseNIK('3273012902010001')).toEqual({ valid: false }); // 2001 not a leap year
    expect(parseNIK('3273013102950001')).toEqual({ valid: false }); // Feb 31
    expect(parseNIK('3273010013950001')).toEqual({ valid: false }); // day 00, month 13
    expect(parseNIK('3273014008950001')).toEqual({ valid: false }); // day 40
    expect(parseNIK('3273017208950001')).toEqual({ valid: false }); // day 72 (32 for women)
  });
});

describe('parseNIK result', () => {
  it('narrows on valid and resolves region names', () => {
    const r = parseNIK('3273014508950003');
    if (!r.valid) throw new Error('expected a valid NIK');
    expect(r.province?.name).toBe('Jawa Barat');
    expect(r.regency?.name).toBe('Kota Bandung');
    expect(r.district?.code).toBe('327301');
    expect(r.serial).toBe('0003');
  });

  it('stays valid when the region code is unknown', () => {
    const r = parseNIK('0000014508950003');
    expect(r.valid).toBe(true);
    if (r.valid) expect(r.province).toBeUndefined();
  });

  it('rejects serial 0000', () => {
    expect(parseNIK('3273014508950000')).toEqual({ valid: false });
  });
});
