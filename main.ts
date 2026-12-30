// Boost make.fun's newest posts on X (round boost-x-daily-20261229-2000).
// POSTS.json lists 1-4 quote posts from one public account, each tied to a
// different @makefunai pool post, each carrying make.fun or @makefunai plus
// this account's play code, and each answered post liked from the same
// account. This program validates the list shape offline and copies
// POSTS.json to /output; the house reads the posts themselves.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const data: unknown = JSON.parse(readFileSync(join(here, 'POSTS.json'), 'utf8'));
const posts = (data as { posts?: unknown })?.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post URLs');
}
const seen = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  if (typeof post !== 'string') throw new Error('every post must be a URL string');
  const match =
    /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(\?[^\s#]*)?(#[^\s]*)?$/.exec(post);
  if (!match) throw new Error(`not an X status URL: ${post}`);
  if (match[3].toLowerCase() === 'makefunai') {
    throw new Error('posts must come from the entrant account, not @makefunai');
  }
  if (handle === null) handle = match[3].toLowerCase();
  if (match[3].toLowerCase() !== handle) {
    throw new Error(`posts must come from one account, saw @${match[3]}`);
  }
  if (seen.has(match[4])) throw new Error(`duplicate post id: ${match[4]}`);
  seen.add(match[4]);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'POSTS.json'), join(outDir, 'POSTS.json'));
console.log(`POSTS.json ok: ${posts.length} post(s) from @${handle}`);
for (const post of posts) console.log(post);
