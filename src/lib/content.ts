import { getCollection } from 'astro:content';
import { parse } from 'yaml';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const optional = z.string().trim().nullish();
const links = z.array(z.object({ label: text, url: text })).default([]);
const taxonomy = z.object({ name: text, order: z.number().default(100) });
const profileSchema = z.object({
  name: text, affiliation: text, degree: text, description: text,
  photo: optional, photoAlt: optional, intro: text, about: z.array(text).default([]),
  interests: z.array(text).default([]),
  emails: z.array(z.object({ label: text, address: z.email() })).default([]),
  social: links,
  cv: optional, resume: optional, automationResume: optional, cvDate: optional, resumeDate: optional,
});
const recordsSchema = z.object({
  education: z.array(z.object({ institution: text, institutionLogo: optional, schoolName: optional, schoolLogo: optional,
    program: text, period: optional,
    location: optional, details: z.array(text).nullish(), coursework: z.array(text).nullish(),
    kind: z.enum(['degree', 'study']).default('degree') })).default([]),
  research: z.array(z.object({ institution: text, institutionAbbreviation: optional, role: text, period: optional, lab: optional,
    institutionLogo: optional, labLogo: optional,
    summary: text, contributions: z.array(text).nullish(), tools: z.array(text).nullish(),
    projects: z.array(text).nullish(), images: z.array(z.object({
      image: text, alt: text, caption: optional, credit: optional, source: optional,
    })).nullish() })).default([]),
  publications: z.array(z.object({ title: text, type: z.enum([
    'Journal Publication', 'Conference Publication', 'Conference Presentation',
    'Poster Presentation', 'Research Report',
  ]), authors: optional, venue: optional, date: optional, detail: optional, doi: optional,
    pdf: optional, url: optional })).default([]),
  skills: z.array(z.object({ category: text, items: z.array(text).default([]) })).default([]),
  honors: z.array(z.object({ name: text, detail: optional })).default([]),
});

const files = import.meta.glob('/src/content/data/**/*.yml', {
  eager: true, query: '?raw', import: 'default',
}) as Record<string, string>;

export const reviewing = import.meta.env.MODE === 'review';
export const profile = profileSchema.parse(parse(files['/src/content/data/profile.yml']));
export const records = recordsSchema.parse(parse(files['/src/content/data/records.yml']));

export function idFromReference(value: string) {
  return value.split('/').at(-1)!.replace(/\.(?:ya?ml|md)$/i, '');
}
function loadTaxonomy(folder: string) {
  return Object.entries(files)
    .filter(([path]) => path.includes('/data/' + folder + '/'))
    .map(([path, raw]) => ({ id: idFromReference(path), ...taxonomy.parse(parse(raw)) }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}
export const categories = loadTaxonomy('categories');
export const tags = loadTaxonomy('tags');
export const categoryName = (id: string) => categories.find((item) => item.id === id)?.name ?? id;
export const tagName = (id: string) => tags.find((item) => item.id === id)?.name ?? id;

const months = 'January February March April May June July August September October November December'.split(' ');
const shortMonths = months.map((month) => month.slice(0, 3).toLowerCase());
const monthNames = [...months, ...shortMonths].join('|');
const projectDate = new RegExp('\\b(?:(' + monthNames + ')\\.?\\s+)?(\\d{4})\\b', 'gi');

function projectTiming(duration?: string | null, released?: string | null) {
  const workDates = [...(duration ?? '').matchAll(projectDate)];
  const dates = workDates.length ? workDates : [...(released ?? '').matchAll(projectDate)];
  const end = dates.at(-1);
  if (!end) return { sortDate: 0, years: undefined };

  const startYear = dates[0][2];
  const [, endMonth, endYear] = end;
  if (workDates.length && /\b(?:present|ongoing)\s*$/i.test(duration ?? '')) {
    return { sortDate: Number.MAX_SAFE_INTEGER, years: startYear + '–Present' };
  }

  const month = endMonth ? shortMonths.indexOf(endMonth.slice(0, 3).toLowerCase()) + 1 : 0;
  return {
    sortDate: Number(endYear) * 100 + month,
    years: startYear === endYear ? endYear : startYear + '–' + endYear,
  };
}

export async function listProjects() {
  const canonical = await getCollection('projects', (entry) => reviewing || entry.data.published);
  const drafts = reviewing ? (await getCollection('reviewProjects')) : [];
  const entries = new Map([...drafts, ...canonical].map((entry) => [entry.id, entry]));
  return [...entries.values()].map((entry) => {
    for (const [key, values] of [
      ['categories', categories], ['tags', tags],
    ] as const) {
      for (const ref of entry.data[key]) {
        if (!values.some(({ id }) => id === idFromReference(ref))) {
          throw new Error('Project ' + entry.id + ' references a missing ' + key + ' entry: ' + ref);
        }
      }
    }
    return { ...entry, timing: projectTiming(entry.data.duration, entry.data.released) };
  }).sort((a, b) => b.timing.sortDate - a.timing.sortDate || a.data.order - b.data.order
    || a.data.title.localeCompare(b.data.title));
}
export type Project = Awaited<ReturnType<typeof listProjects>>[number];
export const projectUrl = (id: string) => '/projects/' + id + '/';

export function safeUrl(value?: string | null) {
  if (!value) return undefined;
  if (/^\/(?!\/)[^\\\u0000-\u001f]*$/.test(value)) return value;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' ? parsed.href : undefined;
  } catch { return undefined; }
}
