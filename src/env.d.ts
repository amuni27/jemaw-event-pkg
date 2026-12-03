/// <reference types="astro/client" />

declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
  }
}

declare namespace App {
  interface Locals {
    admin?: { id: number; email: string };
  }
}
