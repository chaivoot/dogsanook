// Astro integration: fail the build if an em dash (U+2014) appears anywhere.
//
// The owner never uses em dashes (CLAUDE.md §9). Use " - " instead; en dashes
// in ranges (11:00–19:00) are fine. This runs inside `astro build`, so it also
// blocks Vercel deploys (vercel.json runs `astro build` directly, not npm
// scripts). Do not remove it.
//
// Checks two places:
//   1. astro:build:start - every text file under src/ (posts, pages, config)
//   2. astro:build:done  - every built .html/.xml/.txt/.json file in dist/
//
// The character is written as an escape so this file never matches itself.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const EM_DASH = '\u2014';
const SRC_EXT = /\.(md|mdx|astro|ts|tsx|js|mjs|css|json|html|txt)$/i;
const OUT_EXT = /\.(html|xml|txt|json)$/i;

async function walk(dir, ext) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p, ext)));
    else if (ext.test(e.name)) out.push(p);
  }
  return out;
}

async function scan(dir, ext, root) {
  const hits = [];
  for (const f of await walk(dir, ext)) {
    const lines = (await readFile(f, 'utf8')).split('\n');
    lines.forEach((l, i) => {
      if (l.includes(EM_DASH)) hits.push(`${relative(root, f)}:${i + 1}`);
    });
  }
  return hits;
}

function fail(where, hits) {
  const list = hits.slice(0, 30).join('\n  ');
  const more = hits.length > 30 ? `\n  ...and ${hits.length - 30} more` : '';
  throw new Error(
    `[no-em-dash] Found ${hits.length} em dash(es) in ${where}. ` +
      `Replace with " - " (CLAUDE.md §9):\n  ${list}${more}`
  );
}

export default function noEmDash() {
  let root;
  return {
    name: 'no-em-dash',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:start': async () => {
        const hits = await scan(join(root, 'src'), SRC_EXT, root);
        if (hits.length) fail('src/', hits);
      },
      'astro:build:done': async ({ dir }) => {
        const out = fileURLToPath(dir);
        const hits = await scan(out, OUT_EXT, root);
        if (hits.length) fail('the built site', hits);
      },
    },
  };
}
