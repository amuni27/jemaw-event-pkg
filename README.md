# Jemaw Events website

The Jemaw Events promotion packages site: a bilingual (English and Amharic) public page where customers see packages and **call to book**, plus a private admin where the owner manages packages, items, bundles, prices, FAQ and the booking phone number.

- **Public site:** `/en` and `/am` (`/` sends visitors to their browser's language)
- **Admin:** `/admin` (email and password login)

Built with [Astro](https://astro.build) and Tailwind CSS, running on **Cloudflare Workers** with a **Cloudflare D1** database. It fits Cloudflare's free plan.

## What the admin can do

| Screen | What you manage |
| --- | --- |
| Packages & bundles | Create packages from items and set prices. Leave a price empty to show "Call for price". Create a bundle from 2 or more packages with its own price; the site shows "Save X Birr" when it is cheaper. Show or hide, badge (e.g. "Most popular"), display order. |
| Package items | The services packages are built from (e.g. "Instagram feed post"), with an icon. |
| FAQ | Questions and answers. The section hides when empty. |
| Settings | Booking phone number, business hours, social links, follower counts, optional Telegram link. Empty fields stay hidden. |
| Account | Change the admin password. |

Every text field has an English and an Amharic box. If the Amharic box is empty, the Amharic site shows the English text.

Public pages are cached at Cloudflare's edge for 60 seconds, so changes appear on the site within a minute and most visits never touch the database.

## First-time setup on Cloudflare

You need Node.js 22 or newer and a free [Cloudflare account](https://dash.cloudflare.com/sign-up).

```sh
npm install
npx wrangler login                      # opens the browser to sign in to Cloudflare
npx wrangler d1 create jemaw-db         # prints a database_id
```

1. Copy the printed `database_id` into `wrangler.jsonc` (replace the zeros).
2. Create the tables and load the sample content from the flyer:

   ```sh
   npm run db:migrate:remote
   npm run db:seed:remote
   ```

3. Create the admin login (you'll be asked for a password, at least 10 characters):

   ```sh
   npm run admin:create -- owner@example.com --remote
   ```

4. Deploy:

   ```sh
   npm run deploy
   ```

   Wrangler prints the site address, such as `https://jemaw-events.<your-subdomain>.workers.dev`.

5. Sign in at `/admin`, then **change the placeholder phone number** under Settings, and edit or remove the sample packages.

### Deploy automatically from GitHub (optional)

In the Cloudflare dashboard, go to **Workers & Pages → jemaw-events → Settings → Build**, connect this GitHub repository, and set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. Every push to `main` then deploys.

### Custom domain

When the domain is ready, add it under **Workers & Pages → jemaw-events → Settings → Domains & Routes**. A domain bought through Cloudflare Registrar is sold at cost.

## Local development

```sh
npm install
npm run db:migrate:local
npm run db:seed:local
npm run admin:create -- you@example.com     # local admin
npm run dev                                 # http://localhost:4321
```

Other commands:

```sh
npm test          # unit tests
npm run check     # type check
npm run build     # production build
```

## Costs

| Service | Free allowance | Expected use |
| --- | --- | --- |
| Workers (hosting) | 100,000 requests a day; static files free | Far below |
| D1 (database) | 5 million rows read, 100,000 written a day; 5 GB | Far below |
| Domain | Not included | About $10 to $15 a year for a .com |

If traffic ever passes the free limits, the Workers Paid plan is $5 a month.

## Security notes

- Passwords are hashed with PBKDF2-SHA256 (50,000 iterations, chosen to fit the free plan's CPU limit; stored per hash, so it can be raised later).
- Sessions use a random token in an HttpOnly, SameSite=Lax cookie; only a SHA-256 hash of the token is stored. Sessions last 7 days.
- After 5 failed logins from one IP address, login is blocked for 15 minutes.
- Admin forms are protected against cross-site submissions by Astro's origin check.
- Admin pages are never cached and are marked `noindex`.

## Project layout

```
migrations/       D1 schema
db/seed.sql       Sample content from the flyer
scripts/          create-admin script
src/i18n/         English and Amharic interface text
src/lib/          Database, auth and form helpers
src/pages/[lang]/ Public page
src/pages/admin/  Admin screens
public/           Logo, favicon, link-preview image
```
