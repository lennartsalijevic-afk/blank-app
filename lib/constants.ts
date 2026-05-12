export const CANTONS = [
  'ZH', 'BE', 'LU', 'UR', 'SZ', 'OW', 'NW', 'GL', 'ZG', 'FR',
  'SO', 'BS', 'BL', 'SH', 'AR', 'AI', 'SG', 'GR', 'AG', 'TG',
  'TI', 'VD', 'VS', 'NE', 'GE', 'JU',
] as const;
export type Canton = (typeof CANTONS)[number];

export const REGIONS = [
  'kosovo',
  'albania',
  'north_macedonia',
  'montenegro',
  'south_serbia',
] as const;
export type Region = (typeof REGIONS)[number];

export const DIALECTS = ['gheg', 'tosk', 'mixed'] as const;
export type Dialect = (typeof DIALECTS)[number];

export const RELIGIONS = [
  'muslim',
  'catholic',
  'orthodox',
  'bektashi',
  'none',
  'other',
] as const;
export type Religion = (typeof RELIGIONS)[number];

export const GENDERS = ['m', 'f', 'x'] as const;
export type Gender = (typeof GENDERS)[number];

export const SEEKING = ['m', 'f', 'any'] as const;
export type Seeking = (typeof SEEKING)[number];

export const LOCALES = ['de', 'sq'] as const;
export type Locale = (typeof LOCALES)[number];

export function csvToArray(csv: string | null | undefined): string[] {
  if (!csv) return [];
  return csv.split(',').map((s) => s.trim()).filter(Boolean);
}

export function arrayToCsv(arr: string[] | null | undefined): string {
  if (!arr) return '';
  return arr.filter(Boolean).join(',');
}
