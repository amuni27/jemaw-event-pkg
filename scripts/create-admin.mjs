#!/usr/bin/env node
// Creates the admin account, or resets its password if it already exists.
//
//   npm run admin:create -- owner@example.com            # local dev database
//   npm run admin:create -- owner@example.com --remote   # live Cloudflare database
//
// The password is typed in the terminal (hidden) and only its hash is stored.
// For automation you can pass it in the ADMIN_PASSWORD environment variable.
import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { hashPassword } from '../src/lib/password.js';

const args = process.argv.slice(2);
const email = args.find((a) => !a.startsWith('--'));
const remote = args.includes('--remote');

if (!email || !/^[^@\s']+@[^@\s']+\.[^@\s']+$/.test(email)) {
  console.error('Usage: npm run admin:create -- <email> [--remote]');
  process.exit(1);
}

function askHidden(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const write = rl._writeToOutput?.bind(rl);
  rl._writeToOutput = (s) => write?.(s.includes(question) ? s : '');
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const password = process.env.ADMIN_PASSWORD ?? (await askHidden('New admin password (at least 10 characters): '));
if (password.length < 10) {
  console.error('Password must be at least 10 characters.');
  process.exit(1);
}

const hash = await hashPassword(password);
// email is validated above (no quotes); hash is base64 plus '$', so both are safe in SQL literals.
const sql =
  `INSERT INTO admins (email, password_hash) VALUES ('${email}', '${hash}') ` +
  `ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash; ` +
  `DELETE FROM sessions WHERE admin_id = (SELECT id FROM admins WHERE email = '${email}');`;

execFileSync('npx', ['wrangler', 'd1', 'execute', 'jemaw-db', remote ? '--remote' : '--local', '--command', sql], {
  stdio: 'inherit',
});
console.log(`Admin ${email} is ready (${remote ? 'live' : 'local'} database).`);
