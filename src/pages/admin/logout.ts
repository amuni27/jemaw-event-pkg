import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { destroySession } from '../../lib/auth';

export const POST: APIRoute = async ({ cookies, redirect }) => {
  await destroySession(env.DB, cookies);
  return redirect('/admin/login', 303);
};
