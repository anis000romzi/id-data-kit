import { getDistrict, getProvince, getRegency, type Area } from '../wilayah';

export type { Area } from '../wilayah';

export interface ValidNIK {
  valid: true;
  province: Area | undefined;
  regency: Area | undefined;
  district: Area | undefined;
  gender: 'M' | 'F';
  birthDate: string;
  serial: string;
}

export interface InvalidNIK {
  valid: false;
}

export type NIKResult = ValidNIK | InvalidNIK;

export function parseNIK(nik: string): NIKResult {
  const splittedNIK =
    /^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{4})$/.exec(nik);

  if (!splittedNIK) {
    return { valid: false };
  }

  const [, prov, kab, kec, dd, mm, yy, serial] = splittedNIK;

  if (serial === '0000') {
    return { valid: false };
  }

  const province = getProvince(prov);
  const regency = getRegency(prov + kab);
  const district = getDistrict(prov + kab + kec);

  let day = Number(dd);
  const gender = day > 40 ? 'F' : 'M';
  if (day > 40) day -= 40;

  const yy2 = Number(yy);
  const year = yy2 <= new Date().getFullYear() % 100 ? 2000 + yy2 : 1900 + yy2;
  const month = Number(mm);

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return { valid: false };
  }
  const birthDate = `${year}-${mm}-${String(day).padStart(2, '0')}`;

  return {
    valid: true,
    province,
    regency,
    district,
    gender,
    birthDate,
    serial,
  };
}
