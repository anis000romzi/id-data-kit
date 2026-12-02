export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// TODO: NPWP formatter

// TODO: Phone Number formatter

// TODO: Number to Indonesian words (250.000 to Dua Ratus Lima Puluh Ribu)

// TODO: Kelurahan list lookups

// TODO: Postal codes

// TODO: Indonesian date formatting

// TODO: PPN/PPh helpers
