import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'yaml';

const dist = resolve('dist');
const base = new URL('https://youngjae0213.github.io');
const review = process.argv.includes('--review');
const errors = [];
function exists(path) {
  return [path, join(path, 'index.html')].some((candidate) =>
    existsSync(candidate) && statSync(candidate).isFile());
}

assert(exists(join(dist, 'index.html')), 'Run the build before the site check.');
const htmlFiles = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'));
for (const file of htmlFiles) {
  const html = readFileSync(join(dist, file), 'utf8');
  if (!html.includes('<title>') || !html.includes('rel="canonical"') || !html.includes('property="og:image"')) {
    errors.push(file + ': missing page metadata');
  }
  if (review && !html.includes('noindex, nofollow')) errors.push(file + ': review indexing disabled tag missing');
  if (/(?:\(\d{3}\)\s*\d{3}-\d{4}|010-\d{4}-\d{4}|href="tel:)/.test(html)) {
    errors.push(file + ': private phone number in HTML');
  }
  const absolute = new URL(file.replaceAll('\\', '/'), base);
  for (const [tag] of html.matchAll(/<a\s[^>]*>/gi)) {
    const href = tag.match(/\shref="([^"]+)"/i)?.[1];
    if (!href || /\sdownload(?:[\s=>])/i.test(tag)) continue;
    if (!/^(?:\/uploads\/|https:\/\/doi\.org\/)|\.pdf(?:[?#]|$)/i.test(href)) continue;
    if (!tag.includes('target="_blank"') || !/\srel="[^"]*\bnoopener\b/.test(tag)) {
      errors.push(file + ': expected a new tab for ' + href);
    }
  }
  const targets = [
    ...Array.from(html.matchAll(/(?:^|\s)(?:href|src|data|poster|content)="([^"]+)"/gi), (match) => match[1])
      .filter((value) => value.startsWith('/') || value.startsWith(base.href) || /^(?:javascript|vbscript):/i.test(value)),
    ...Array.from(html.matchAll(/\ssrcset="([^"]+)"/gi), (match) => match[1])
      .flatMap((value) => value.split(',').map((item) => item.trim().split(/\s+/)[0])),
  ];
  for (const target of targets) {
    const parsed = new URL(target.replaceAll('&amp;', '&'), absolute);
    if (['javascript:', 'vbscript:'].includes(parsed.protocol)) {
      errors.push(file + ': unsafe link scheme');
    } else if (parsed.origin === base.origin && !exists(join(dist, decodeURIComponent(parsed.pathname)))) {
      errors.push(file + ': missing ' + target);
    }
  }
}

for (const name of ['robots.txt', 'sitemap-index.xml']) {
  if (!exists(join(dist, name))) errors.push(name + ' is missing');
}
if (!review && !readFileSync(join(dist, 'robots.txt'), 'utf8').includes('Sitemap:')) {
  errors.push('Production robots.txt is missing sitemap.');
}
if (!review && existsSync('review-content/projects')) {
  const publicEntries = new Set(readdirSync('src/content/projects').filter((file) => file.endsWith('.md')));
  for (const file of readdirSync('review-content/projects').filter((file) => file.endsWith('.md') && !publicEntries.has(file))) {
    const route = 'projects/' + file.slice(0, -3) + '/index.html';
    if (exists(join(dist, route))) errors.push('Local review entry was emitted: ' + route);
  }
}

const cms = parse(readFileSync('.pages.yml', 'utf8'));
for (const entry of cms.content) {
  if (!existsSync(entry.path)) errors.push('Missing CMS path: ' + entry.path);
}
for (const entry of cms.media) {
  if (!existsSync(entry.input)) errors.push('Missing CMS media folder: ' + entry.input);
}
assert.equal(errors.length, 0, errors.join('\n'));
console.log('Validated ' + htmlFiles.length + ' pages, internal links and media, sitemap, and CMS paths.');
