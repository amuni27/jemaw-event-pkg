import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';
import { getSessionAdmin } from './lib/auth';

const PUBLIC_CACHE_SECONDS = 60;
const PUBLIC_PATHS = new Set(['/en', '/en/', '/am', '/am/']);

function withSecurityHeaders(res: Response, isAdmin: boolean): Response {
  const headers = new Headers(res.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'DENY');
  if (isAdmin) {
    headers.set('Cache-Control', 'no-store');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) {
    const admin = await getSessionAdmin(env.DB, context.cookies);
    if (admin) context.locals.admin = admin;
    const isLogin = pathname === '/admin/login' || pathname === '/admin/login/';
    if (!admin && !isLogin) {
      return context.redirect('/admin/login', 302);
    }
    return withSecurityHeaders(await next(), true);
  }

  // Public pages: serve from Cloudflare's edge cache for a short time so most
  // visits never touch the database. Admin changes show within a minute.
  if (context.request.method === 'GET' && PUBLIC_PATHS.has(pathname) && typeof caches !== 'undefined') {
    const cache = (caches as unknown as { default: Cache }).default;
    const key = new Request(context.url.toString(), { method: 'GET' });
    const hit = cache ? await cache.match(key) : undefined;
    if (hit) return hit;
    const res = withSecurityHeaders(await next(), false);
    if (res.status === 200 && cache) {
      res.headers.set('Cache-Control', `public, max-age=0, s-maxage=${PUBLIC_CACHE_SECONDS}`);
      const toStore = res.clone();
      const ctx = (context.locals as { cfContext?: { waitUntil(p: Promise<unknown>): void } }).cfContext;
      const put = cache.put(key, toStore);
      if (ctx) ctx.waitUntil(put);
      else await put;
    }
    return res;
  }

  return withSecurityHeaders(await next(), false);
});
