#!/usr/bin/env node
// Writes data/lastmod.json: the day each page's content last changed, from git. The sitemap and the blog's structured
// data use it. It is committed because the Docker build has no git history (.dockerignore leaves .git out).
//
//   npm run lastmod     run after changing content, before committing; files with uncommitted changes get today
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const git = (...args) => execFileSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);

const HOME = 'layouts/_default/index.html';
const paths = ['content', 'data/compare', HOME];
const changed = new Set(git('status', '--porcelain', '--no-renames', '-uall', '--', ...paths).map((line) => line.slice(3)));
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const day = (file) => (changed.has(file) ? today : git('log', '-1', '--format=%cs', '--', file)[0]);

const files = [...new Set(git('ls-files', '--cached', '--others', '--exclude-standard', '--deduplicate', '--', ...paths))]
    .filter((file) => !git('ls-files', '--deleted', '--', file).length)
    .sort();
const dates = Object.fromEntries(files.map((file) => [file, day(file)]));

// The comparison tables come from data/compare: a product's values date its page, and everything dates /compare/
const latest = (...days) => days.filter(Boolean).sort().at(-1);
const shared = files.filter((f) => f.startsWith('data/compare/') && !f.includes('/values/')).map((f) => dates[f]);
const values = (id) => dates[`data/compare/values/${id}.yaml`];
for (const file of files.filter((f) => /^content\/compare\/.+\.html$/.test(f))) {
    const id = file.slice('content/compare/'.length, -'.html'.length);
    const tables = id === '_index'
        ? files.filter((f) => f.startsWith('data/compare/values/')).map((f) => dates[f])
        : [values('openvireo'), values(id)];
    dates[file] = latest(dates[file], ...shared, ...tables);
}

const pages = Object.entries(dates).filter(([file]) => file === HOME || /^content\/.+\.(html|md)$/.test(file));
writeFileSync(join(root, 'data/lastmod.json'), JSON.stringify(Object.fromEntries(pages), null, 2) + '\n');
console.log(`data/lastmod.json: ${pages.length} pages`);
