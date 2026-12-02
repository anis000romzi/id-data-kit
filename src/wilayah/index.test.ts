import { describe, it, expect } from 'vitest';
import {
  getProvince,
  getRegency,
  getDistrict,
  listProvinces,
  listRegencies,
  listDistricts,
} from './index';

describe('wilayah lookups', () => {
  it('finds a province', () => {
    expect(getProvince('32')).toEqual({ code: '32', name: 'Jawa Barat' });
  });

  it('includes the 2022 Papua provinces', () => {
    expect(getProvince('96')?.name).toBe('Papua Barat Daya');
    expect(listProvinces()).toHaveLength(38);
  });

  it('finds a regency with or without dots', () => {
    expect(getRegency('3273')?.name).toBe('Kota Bandung');
    expect(getRegency('32.73')?.name).toBe('Kota Bandung');
  });

  it('finds a district with or without dots', () => {
    const d = getDistrict('32.73.01');
    expect(d?.code).toBe('327301');
    expect(getDistrict('327301')).toEqual(d);
  });

  it('keeps escaped quotes from the CSV', () => {
    expect(getDistrict('352922')?.name).toBe('Ra"as');
  });

  it('returns undefined for unknown or malformed codes', () => {
    expect(getProvince('00')).toBeUndefined();
    expect(getProvince('3')).toBeUndefined();
    expect(getRegency('327')).toBeUndefined();
    expect(getDistrict('9999999')).toBeUndefined();
  });

  it('lists children of a parent', () => {
    const regencies = listRegencies('32');
    expect(regencies.length).toBeGreaterThan(20);
    expect(regencies.every((r) => r.code.startsWith('32'))).toBe(true);

    const districts = listDistricts('32.73');
    expect(districts.length).toBeGreaterThan(20);
    expect(districts.every((d) => d.code.startsWith('3273'))).toBe(true);
  });

  it('returns empty lists for bad parent codes', () => {
    expect(listRegencies('3')).toEqual([]);
    expect(listDistricts('00.00')).toEqual([]);
  });
});
