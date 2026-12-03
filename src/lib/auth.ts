import type { AstroCookies } from 'astro';
import { verifyPassword } from './password.js';

export const SESSION_COOKIE = 'jemaw_admin';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const MAX_FAILED_ATTEMPTS = 5;

export interface AdminUser {
  id: number;
  email: string;
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function clientIp(request: Request): string {
  return request.headers.get('cf-connecting-ip') ?? 'local';
}

/** True when this IP has hit the failed-login limit in the current window. */
export async function isRateLimited(db: D1Database, ip: string, now = Date.now()): Promise<boolean> {
  const row = await db
    .prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ? AND at > ?')
    .bind(ip, now - ATTEMPT_WINDOW_MS)
    .first<{ n: number }>();
  return (row?.n ?? 0) >= MAX_FAILED_ATTEMPTS;
}

export async function recordFailedAttempt(db: D1Database, ip: string, now = Date.now()): Promise<void> {
  await db.batch([
    db.prepare('INSERT INTO login_attempts (ip, at) VALUES (?, ?)').bind(ip, now),
    db.prepare('DELETE FROM login_attempts WHERE at < ?').bind(now - ATTEMPT_WINDOW_MS),
  ]);
}

/** Checks email and password. Returns the admin on success, otherwise null. */
export async function checkCredentials(db: D1Database, email: string, password: string): Promise<AdminUser | null> {
  const row = await db
    .prepare('SELECT id, email, password_hash FROM admins WHERE email = ?')
    .bind(email.trim())
    .first<{ id: number; email: string; password_hash: string }>();
  if (!row) {
    // Spend similar time on unknown emails so they can't be told apart by timing.
    await verifyPassword(password, 'pbkdf2$50000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=');
    return null;
  }
  return (await verifyPassword(password, row.password_hash)) ? { id: row.id, email: row.email } : null;
}

export async function createSession(db: D1Database, cookies: AstroCookies, adminId: number, secure: boolean) {
  const token = randomToken();
  const expires = Date.now() + SESSION_TTL_MS;
  await db.batch([
    db.prepare('INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)').bind(await sha256Hex(token), adminId, expires),
    db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Date.now()),
  ]);
  cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    expires: new Date(expires),
  });
}

export async function getSessionAdmin(db: D1Database, cookies: AstroCookies): Promise<AdminUser | null> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await db
    .prepare(
      'SELECT a.id, a.email FROM sessions s JOIN admins a ON a.id = s.admin_id WHERE s.token_hash = ? AND s.expires_at > ?',
    )
    .bind(await sha256Hex(token), Date.now())
    .first<AdminUser>();
  return row ?? null;
}

export async function destroySession(db: D1Database, cookies: AstroCookies) {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256Hex(token)).run();
  }
  cookies.delete(SESSION_COOKIE, { path: '/' });
}
