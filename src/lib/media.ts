import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';

const root = resolve('public/uploads');
export const rasterExtension = /\.(?:jpe?g|png|webp)$/i;
export const imagePath = /^\/uploads\/[\w%./-]+\.(?:jpe?g|png|webp|svg)$/i;

export function readablePath(path?: string | null) {
  if (!path?.startsWith('/uploads/')) return undefined;
  try {
    const local = resolve('public', '.' + decodeURIComponent(path));
    return local.startsWith(root + sep) && existsSync(local) && statSync(local).isFile() ? local : undefined;
  } catch { return undefined; }
}

// Keep the original PDF URL valid while giving each revision its own browser cache entry.
export function documentUrl(path: string) {
  const file = readablePath(path);
  if (!file || !/\.pdf$/i.test(file)) return path;
  const version = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12);
  return path + '?v=' + version;
}

export function variants() {
  if (!existsSync(root)) return [];
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && rasterExtension.test(entry.name))
    .flatMap((entry) => {
      const file = resolve(entry.parentPath, entry.name);
      const key = relative(root, file).split(sep).join('/');
      return [480, 960].map((width) => ({
        params: { variant: width + '/' + key + '.webp' }, props: { file, width },
      }));
    });
}
export function assetVariant(path: string, width: 480 | 960) {
  return '/media/' + width + '/' + path.slice('/uploads/'.length) + '.webp';
}

export function documentDate(path?: string | null, configured?: string | null) {
  const local = readablePath(path);
  if (!local) return undefined;
  try {
    const fromGit = execFileSync('git', ['log', '-1', '--format=%cs', '--', relative(process.cwd(), local)],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (fromGit) return fromGit;
  } catch { /* A new local document can be dated without Git history. */ }
  return configured || statSync(local).mtime.toISOString().slice(0, 10);
}
