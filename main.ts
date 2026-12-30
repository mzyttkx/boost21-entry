// Boost make.fun's newest posts on X (round boost-x-daily-20261229-2000).
//
// The entry itself lives on X: four public quote posts from @anhaonb66,
// each quoting a different @makefunai pool post, each in its own words
// carrying make.fun or @makefunai plus this account's play code, and
// each answered post liked from the same account. Posts and likes stay
// public until the results are out.
//
// POSTS.json lists those quote posts. This program is the offline
// gatekeeper for that list: it refuses anything that is not 1-4 distinct
// X status URLs from one entrant account (never @makefunai itself, the
// account being boosted), then copies the list to /output where the
// house reads the posts and scores the likes, reposts and quotes they
// gain after entry. No network, no dependencies: Node 22 runs the
// TypeScript directly.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const raw: unknown = JSON.parse(readFileSync(join(here, 'POSTS.json'), 'utf8'));
const posts = (raw as { posts?: unknown })?.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post URLs');
}

const statusUrl =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(\?[^\s#]*)?(#[^\s]*)?$/;
const seen = new Set<string>();
let handle: string | null = null;

for (const post of posts) {
  if (typeof post !== 'string') {
    throw new Error('every post must be a URL string');
  }
  const match = statusUrl.exec(post);
  if (!match) {
    throw new Error(`not an X status URL: ${post}`);
  }
  const author = match[3].toLowerCase();
  if (author === 'makefunai') {
    throw new Error('posts must come from the entrant, not @makefunai');
  }
  if (handle === null) handle = author;
  if (author !== handle) {
    throw new Error(`posts must come from one account, saw @${match[3]}`);
  }
  if (seen.has(match[4])) {
    throw new Error(`duplicate post id: ${match[4]}`);
  }
  seen.add(match[4]);
}

// The house reads /output; MAKEFUN_OUTPUT_DIR lets a local dry run
// point somewhere writable instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'POSTS.json'), join(outDir, 'POSTS.json'));
console.log(`POSTS.json ok: ${posts.length} post(s) from @${handle}`);
for (const post of posts) console.log(post);
