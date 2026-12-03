// Small helpers for reading admin form posts safely.

export function str(form: FormData, key: string, max = 2000): string {
  const v = form.get(key);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/** Whole Birr amount, or null when left empty. Throws on anything else. */
export function price(form: FormData, key: string): number | null {
  const raw = str(form, key, 20).replace(/[,\s]/g, '');
  if (raw === '') return null;
  if (!/^\d{1,9}$/.test(raw)) throw new Error('Price must be a whole number of Birr, or left empty for "Call for price".');
  return Number(raw);
}

export function int(form: FormData, key: string, fallback = 0): number {
  const n = Number(str(form, key, 12));
  return Number.isFinite(n) ? Math.trunc(n) : fallback;
}

export function bool(form: FormData, key: string): number {
  return form.get(key) ? 1 : 0;
}

/** All checked ids for a multi-checkbox field. */
export function ids(form: FormData, key: string): number[] {
  return [...new Set(form.getAll(key).map((v) => Number(v)).filter((n) => Number.isInteger(n) && n > 0))];
}

/** Accepts an empty value or an https:// link. */
export function url(form: FormData, key: string): string {
  const v = str(form, key, 500);
  if (v === '') return '';
  if (!/^https:\/\/[^\s]+$/i.test(v)) throw new Error(`"${v}" is not a valid link. Links must start with https://`);
  return v;
}

/** Route param to a positive integer id, or 'new'. Returns null for anything else. */
export function routeId(param: string | undefined): number | 'new' | null {
  if (param === 'new') return 'new';
  const n = Number(param);
  return Number.isInteger(n) && n > 0 ? n : null;
}
