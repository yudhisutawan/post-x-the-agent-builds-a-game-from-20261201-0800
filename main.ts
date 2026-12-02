// Entry for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, stdlib only).
//
// The entry is the X post itself: a 20-second vertical video of an AI coding
// agent building a Neon Flappy Bird game from one prompt while you watch,
// ending on make.fun's referral end card. This program does the one thing the
// harness asks of it: it copies POST.json from the repository root into the
// output directory, where the gate reads the post's address. The house reads
// the post's views and interactions from X itself; nothing written here is
// scored.
//
// POST.json currently holds a TODO placeholder: the real post address goes in
// after the video is posted from @KexOne100x, before the entry is submitted.
// A placeholder url still copies fine; the gate refuses it until it is real,
// which is the correct behaviour for an unposted entry.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = join(BOT_DIR, 'POST.json');

// Reads POST.json and insists it is a JSON object with a url string, so a
// malformed file fails here with a clear message instead of reaching the gate.
function readPost(): { url: string } {
  let raw: string;
  try {
    raw = readFileSync(POST_FILE, 'utf8');
  } catch (err) {
    throw new Error(`POST.json not found in ${BOT_DIR}: ${(err as Error).message}`);
  }
  const post = JSON.parse(raw) as unknown;
  if (typeof post !== 'object' || post === null || Array.isArray(post) ||
      typeof (post as { url?: unknown }).url !== 'string') {
    throw new Error('POST.json must be a JSON object with a "url" string');
  }
  return post as { url: string };
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// Fail loudly on a malformed POST.json instead of handing the gate a file it
// cannot read. The copy below still moves the original bytes unchanged, so
// the two grader runs agree.
try {
  readPost();
} catch (err) {
  console.error(`POST.json in ${BOT_DIR} is not usable: ${(err as Error).message}`);
  process.exit(1);
}
try {
  copyFileSync(POST_FILE, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
