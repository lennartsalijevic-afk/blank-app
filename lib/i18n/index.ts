import de from './dictionaries/de.json';
import sq from './dictionaries/sq.json';
import type { Locale } from '../constants';

export type Dictionary = Record<string, string>;

const dictionaries: Record<Locale, Dictionary> = {
  de: de as Dictionary,
  sq: sq as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.de;
}

export function translate(dict: Dictionary, key: string, vars?: Record<string, string | number>): string {
  let value = dict[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }
  return value;
}
