// Fails when a text file in the repo (committed or new, not ignored) has a TODO without an issue number.
// Open points are GitHub issues; a file may only point to one: TODO(#12): ...
// Usage: node scripts/check-todos.mjs [path prefix to skip ...]
// Copied from trackIT-Systems/web; keep both in step.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const skip = [/^package-lock\.json$/, /(^|\/)public\//, /^scripts\/check-todos\.mjs$/, ...process.argv.slice(2).map((p) => new RegExp(`^${p}`))];
const textFile = /\.(astro|ts|mjs|js|json|md|mdx|yml|yaml|css|html|caddy|txt)$|(^|\/)(Dockerfile|Caddyfile)$/;
// TODO( or TODO: that is not TODO(#<number>)
const loose = /\bTODO(?!\(#\d+\))(\(|:)/;

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && textFile.test(f) && !skip.some((s) => s.test(f)));

const problems = [];
for (const file of files) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (loose.test(line)) problems.push(`${file}:${i + 1}: ${line.trim().slice(0, 120)}`);
    });
}

if (problems.length) {
  console.error('TODO without an issue number. Open an issue and write TODO(#<number>): ..., or remove the TODO.\n');
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`No TODO without an issue (${files.length} files).`);
