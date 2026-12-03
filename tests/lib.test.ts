import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '../src/lib/password.js';
import { bundleSavings, formatBirr, pick, telHref } from '../src/lib/catalog';
import { ids, price, routeId, url } from '../src/lib/form';

describe('password hashing', () => {
  it('verifies the right password and rejects a wrong one', async () => {
    const hash = await hashPassword('correct horse battery', 1000);
    expect(hash.startsWith('pbkdf2$1000$')).toBe(true);
    expect(await verifyPassword('correct horse battery', hash)).toBe(true);
    expect(await verifyPassword('wrong password', hash)).toBe(false);
  });

  it('rejects malformed hashes', async () => {
    expect(await verifyPassword('x', 'plain')).toBe(false);
    expect(await verifyPassword('x', 'pbkdf2$999999999$AA==$AA==')).toBe(false);
  });
});

describe('bundleSavings', () => {
  it('returns the saving when the bundle is cheaper', () => {
    expect(bundleSavings(11000, [7000, 5000])).toBe(1000);
  });
  it('returns null when a part has no price or there is no saving', () => {
    expect(bundleSavings(11000, [7000, null])).toBeNull();
    expect(bundleSavings(12000, [7000, 5000])).toBeNull();
    expect(bundleSavings(null, [7000, 5000])).toBeNull();
    expect(bundleSavings(1000, [])).toBeNull();
  });
});

describe('display helpers', () => {
  it('falls back to English when Amharic is empty', () => {
    expect(pick('am', 'Hello', '')).toBe('Hello');
    expect(pick('am', 'Hello', 'ሰላም')).toBe('ሰላም');
    expect(pick('en', 'Hello', 'ሰላም')).toBe('Hello');
  });
  it('formats Birr in both languages', () => {
    expect(formatBirr(7000, 'en')).toBe('7,000 Birr');
    expect(formatBirr(7000, 'am')).toBe('7,000 ብር');
  });
  it('builds tel links', () => {
    expect(telHref('+251 911 23-45-67')).toBe('tel:+251911234567');
    expect(telHref('0911 234567')).toBe('tel:0911234567');
    expect(telHref('')).toBe('');
  });
});

describe('form helpers', () => {
  const fd = (entries: [string, string][]) => {
    const f = new FormData();
    for (const [k, v] of entries) f.append(k, v);
    return f;
  };
  it('parses prices', () => {
    expect(price(fd([['p', '7,000']]), 'p')).toBe(7000);
    expect(price(fd([['p', '']]), 'p')).toBeNull();
    expect(() => price(fd([['p', '-5']]), 'p')).toThrow();
    expect(() => price(fd([['p', '12.5']]), 'p')).toThrow();
  });
  it('only accepts https links', () => {
    expect(url(fd([['u', 'https://t.me/jemaw']]), 'u')).toBe('https://t.me/jemaw');
    expect(url(fd([['u', '']]), 'u')).toBe('');
    expect(() => url(fd([['u', 'javascript:alert(1)']]), 'u')).toThrow();
  });
  it('parses id lists and route ids', () => {
    expect(ids(fd([['i', '1'], ['i', '2'], ['i', '2'], ['i', 'x']]), 'i')).toEqual([1, 2]);
    expect(routeId('new')).toBe('new');
    expect(routeId('12')).toBe(12);
    expect(routeId('0')).toBeNull();
    expect(routeId('abc')).toBeNull();
  });
});
