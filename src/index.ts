export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// TODO: NPWP formatter

// TODO: Phone Number formatter

const SATUAN = [
  '',
  'satu',
  'dua',
  'tiga',
  'empat',
  'lima',
  'enam',
  'tujuh',
  'delapan',
  'sembilan',
] as const;

const SKALA = ['', 'ribu', 'juta', 'miliar', 'triliun', 'kuadriliun'] as const;

export interface NumberToIndonesianWordsOptions {
  titleCase?: boolean;
}

function hundredsToWords(num: number): string[] {
  const words: string[] = [];
  const ratus = Math.floor(num / 100);
  const rest = num % 100;

  if (ratus === 1) words.push('seratus');
  else if (ratus > 1) words.push(SATUAN[ratus], 'ratus');

  if (rest === 10) words.push('sepuluh');
  else if (rest === 11) words.push('sebelas');
  else if (rest > 11 && rest < 20) words.push(SATUAN[rest - 10], 'belas');
  else {
    const puluh = Math.floor(rest / 10);
    const satu = rest % 10;
    if (puluh > 0) words.push(SATUAN[puluh], 'puluh');
    if (satu > 0) words.push(SATUAN[satu]);
  }

  return words;
}

/**
 * Converts an integer to Indonesian words (terbilang).
 *
 * @example numberToIndonesianWords(250000) // "dua ratus lima puluh ribu"
 * @example numberToIndonesianWords(1000) // "seribu"
 * @throws {RangeError} if the value is not a safe integer.
 */
export function numberToIndonesianWords(
  value: number,
  options: NumberToIndonesianWordsOptions = {},
): string {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(
      `numberToIndonesianWords expects a safe integer, got ${value}`,
    );
  }

  let result: string;
  if (value === 0) {
    result = 'nol';
  } else {
    const words: string[] = [];
    let remaining = Math.abs(value);

    for (let i = 0; remaining > 0; i++) {
      const group = remaining % 1000;
      remaining = Math.floor(remaining / 1000);
      if (group === 0) continue;

      const groupWords =
        i === 1 && group === 1
          ? ['seribu']
          : [...hundredsToWords(group), SKALA[i]];
      words.unshift(...groupWords);
    }

    if (value < 0) words.unshift('minus');
    result = words.filter(Boolean).join(' ');
  }

  return options.titleCase
    ? result.replace(/\b\p{L}/gu, (c) => c.toUpperCase())
    : result;
}

// TODO: Kelurahan list lookups

// TODO: Postal codes

// TODO: Indonesian date formatting

// TODO: PPN/PPh helpers
