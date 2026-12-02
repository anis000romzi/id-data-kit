import { PROVINCES } from './data/provinces';
import { REGENCIES } from './data/regencies';
import { DISTRICTS } from './data/districts';

export interface Area {
  code: string;
  name: string;
}

function normalize(code: string): string {
  return String(code).replace(/\./g, '').trim();
}

function lookup(map: Readonly<Record<string, string>>, code: string, len: number): Area | undefined {
  const key = normalize(code);
  if (key.length !== len) return undefined;
  const name = map[key];
  return name === undefined ? undefined : { code: key, name };
}

function children(map: Readonly<Record<string, string>>, parent: string, parentLen: number): Area[] {
  const prefix = normalize(parent);
  if (prefix.length !== parentLen) return [];
  return Object.keys(map)
    .filter((code) => code.startsWith(prefix))
    .map((code) => ({ code, name: map[code] }));
}

/** Province (provinsi) by 2-digit code, e.g. getProvince("32") -> Jawa Barat. */
export function getProvince(code: string): Area | undefined {
  return lookup(PROVINCES, code, 2);
}

/** Regency/city (kabupaten/kota) by 4-digit code, e.g. "3273" or "32.73". */
export function getRegency(code: string): Area | undefined {
  return lookup(REGENCIES, code, 4);
}

/** District (kecamatan) by 6-digit code, e.g. "327301" or "32.73.01". */
export function getDistrict(code: string): Area | undefined {
  return lookup(DISTRICTS, code, 6);
}

export function listProvinces(): Area[] {
  return Object.keys(PROVINCES).map((code) => ({ code, name: PROVINCES[code] }));
}

/** All kabupaten/kota in a province. */
export function listRegencies(provinceCode: string): Area[] {
  return children(REGENCIES, provinceCode, 2);
}

/** All kecamatan in a kabupaten/kota. */
export function listDistricts(regencyCode: string): Area[] {
  return children(DISTRICTS, regencyCode, 4);
}
