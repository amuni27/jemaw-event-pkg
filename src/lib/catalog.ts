// Reading and shaping the package catalogue from D1.
import type { Lang } from '../i18n';

export const ICONS = ['instagram', 'tiktok', 'facebook', 'telegram', 'story', 'video', 'list', 'other'] as const;
export type Icon = (typeof ICONS)[number];

export interface ItemRow {
  id: number;
  name_en: string;
  name_am: string;
  desc_en: string;
  desc_am: string;
  icon: Icon;
  sort: number;
}

export interface PackageRow {
  id: number;
  kind: 'package' | 'bundle';
  name_en: string;
  name_am: string;
  desc_en: string;
  desc_am: string;
  price: number | null;
  badge_en: string;
  badge_am: string;
  visible: number;
  sort: number;
}

export interface FaqRow {
  id: number;
  q_en: string;
  q_am: string;
  a_en: string;
  a_am: string;
  visible: number;
  sort: number;
}

export interface Settings {
  phone: string;
  hours_en: string;
  hours_am: string;
  instagram_url: string;
  tiktok_url: string;
  facebook_url: string;
  telegram_url: string;
  followers_instagram: string;
  followers_tiktok: string;
  followers_facebook: string;
  followers_telegram: string;
}

export const SETTING_KEYS: (keyof Settings)[] = [
  'phone',
  'hours_en',
  'hours_am',
  'instagram_url',
  'tiktok_url',
  'facebook_url',
  'telegram_url',
  'followers_instagram',
  'followers_tiktok',
  'followers_facebook',
  'followers_telegram',
];

/** What a visitor sees for one package card, already in the chosen language. */
export interface PackageView {
  id: number;
  kind: 'package' | 'bundle';
  name: string;
  description: string;
  badge: string;
  price: number | null;
  items: { name: string; description: string; icon: Icon }[];
  /** For bundles: names of the packages inside it. */
  includes: string[];
  /** For bundles: Birr saved against buying the included packages separately, if positive and known. */
  savings: number | null;
}

/** Picks the Amharic text when present, otherwise falls back to English. */
export function pick(lang: Lang, en: string, am: string): string {
  return lang === 'am' && am.trim() ? am : en;
}

/**
 * Savings of a bundle against the sum of its parts.
 * Returns null when any part has no price, or when the bundle isn't cheaper.
 */
export function bundleSavings(bundlePrice: number | null, partPrices: (number | null)[]): number | null {
  if (bundlePrice == null || partPrices.length === 0 || partPrices.some((p) => p == null)) return null;
  const total = (partPrices as number[]).reduce((a, b) => a + b, 0);
  const saved = total - bundlePrice;
  return saved > 0 ? saved : null;
}

export function formatBirr(amount: number, lang: Lang): string {
  const n = new Intl.NumberFormat('en-US').format(amount);
  return lang === 'am' ? `${n} ብር` : `${n} Birr`;
}

export async function getSettings(db: D1Database): Promise<Settings> {
  const { results } = await db.prepare('SELECT key, value FROM settings').all<{ key: string; value: string }>();
  const out = Object.fromEntries(SETTING_KEYS.map((k) => [k, ''])) as unknown as Settings;
  for (const r of results) {
    if ((SETTING_KEYS as string[]).includes(r.key)) out[r.key as keyof Settings] = r.value;
  }
  return out;
}

/** Everything the public page needs, in one round trip to the database. */
export async function getPublicCatalog(db: D1Database, lang: Lang) {
  const [pkgs, items, links, bundleLinks, faqs, settingRows] = await db.batch([
    db.prepare('SELECT * FROM packages WHERE visible = 1 ORDER BY sort, id'),
    db.prepare('SELECT * FROM items ORDER BY sort, id'),
    db.prepare('SELECT package_id, item_id FROM package_items ORDER BY sort, item_id'),
    db.prepare('SELECT bundle_id, package_id FROM bundle_packages ORDER BY sort, package_id'),
    db.prepare('SELECT * FROM faqs WHERE visible = 1 ORDER BY sort, id'),
    db.prepare('SELECT key, value FROM settings'),
  ]);

  const packageRows = pkgs.results as unknown as PackageRow[];
  const itemRows = items.results as unknown as ItemRow[];
  const itemById = new Map(itemRows.map((i) => [i.id, i]));
  const linkRows = links.results as unknown as { package_id: number; item_id: number }[];
  const bundleRows = bundleLinks.results as unknown as { bundle_id: number; package_id: number }[];

  // Bundles may include hidden packages too, so look those up from all packages.
  const allPackages = new Map<number, PackageRow>(packageRows.map((p) => [p.id, p]));
  const missing = [...new Set(bundleRows.map((b) => b.package_id))].filter((id) => !allPackages.has(id));
  if (missing.length) {
    const { results } = await db
      .prepare(`SELECT * FROM packages WHERE id IN (${missing.map(() => '?').join(',')})`)
      .bind(...missing)
      .all<PackageRow>();
    for (const p of results) allPackages.set(p.id, p);
  }

  const itemsOf = (packageId: number) =>
    linkRows.filter((l) => l.package_id === packageId).map((l) => itemById.get(l.item_id)).filter((i): i is ItemRow => !!i);

  const views: PackageView[] = packageRows.map((p) => {
    const parts = bundleRows.filter((b) => b.bundle_id === p.id).map((b) => allPackages.get(b.package_id)).filter((x): x is PackageRow => !!x);
    let packageItems = itemsOf(p.id);
    if (p.kind === 'bundle') {
      const seen = new Set(packageItems.map((i) => i.id));
      for (const part of parts) for (const i of itemsOf(part.id)) if (!seen.has(i.id)) (seen.add(i.id), packageItems.push(i));
    }
    return {
      id: p.id,
      kind: p.kind,
      name: pick(lang, p.name_en, p.name_am),
      description: pick(lang, p.desc_en, p.desc_am),
      badge: pick(lang, p.badge_en, p.badge_am),
      price: p.price,
      items: packageItems.map((i) => ({ name: pick(lang, i.name_en, i.name_am), description: pick(lang, i.desc_en, i.desc_am), icon: i.icon })),
      includes: parts.map((x) => pick(lang, x.name_en, x.name_am)),
      savings: p.kind === 'bundle' ? bundleSavings(p.price, parts.map((x) => x.price)) : null,
    };
  });

  // Items used by at least one visible package, for the "What you get" section.
  const usedIds = new Set(views.flatMap((v) => v.items.map((i) => i.name)));
  const services = itemRows
    .map((i) => ({ name: pick(lang, i.name_en, i.name_am), description: pick(lang, i.desc_en, i.desc_am), icon: i.icon }))
    .filter((i) => usedIds.has(i.name));

  const settings = Object.fromEntries(SETTING_KEYS.map((k) => [k, ''])) as unknown as Settings;
  for (const r of settingRows.results as unknown as { key: string; value: string }[]) {
    if ((SETTING_KEYS as string[]).includes(r.key)) settings[r.key as keyof Settings] = r.value;
  }

  const faqList = (faqs.results as unknown as FaqRow[]).map((f) => ({ q: pick(lang, f.q_en, f.q_am), a: pick(lang, f.a_en, f.a_am) }));

  return { packages: views, services, faqs: faqList, settings };
}

/** Phone number as a `tel:` link: keeps a leading + and digits only. */
export function telHref(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/[^\d]/g, '');
  return digits ? `tel:${trimmed.startsWith('+') ? '+' : ''}${digits}` : '';
}
