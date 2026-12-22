import fs from 'fs';
import path from 'path';
import { query } from './db';

export const TYPES = ['products', 'projects', 'gallery', 'blogs'];
export const readSite = () => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));

// Copies the existing site.json data into the database, once per collection
export async function seed() {
  const s = readSite();
  const initial = {
    products: s.range.flatMap((c) => (c.items || []).map((i) => ({ ...i, category: c.t }))),
    projects: s.projectList || [],
        gallery: s.gallery || [], blogs: []
  };
  for (const t of TYPES) {
    if ((await query('SELECT 1 FROM meta WHERE name = ?', [t])).length) continue;
    // fixed ids + INSERT IGNORE make a repeated or simultaneous import harmless
    for (const [n, doc] of initial[t].entries())
      await query('INSERT IGNORE INTO ?? SET ?', [t, { ...toRow(t, doc), id: `seed-${t}-${n}`, sort: n }]);
    await query('INSERT IGNORE INTO meta SET name = ?', [t]);
  }
}

export const FIELDS = { products: ['name', 'category', 'image', 'text'], projects: ['title', 'location', 'type', 'image', 'images', 'text', 'products'],blogs: ['title', 'tag', 'intro', 'image', 'text'], gallery: ['src', 'cat', 'caption'] };
const ARRAYS = ['images', 'products'];
const isArray = (t, f) => t === 'projects' && ARRAYS.includes(f);
export const toRow = (t, doc) => Object.fromEntries(FIELDS[t].map((f) => [f, isArray(t, f) ? JSON.stringify([].concat(doc[f] || []).map(String)) : String(doc[f] || '').trim()]));
export async function list(t) {
  const rows = await query('SELECT * FROM ?? ORDER BY sort', [t]);
  return rows.map((r) => Object.fromEntries(Object.entries(r).map(([f, v]) => [f, isArray(t, f) ? JSON.parse(v || '[]') : v])));
}

// For the website pages: same shape as site.json, with DB data
export async function getSite() {
  const s = readSite();
  try {
    await seed();
    const [p, pj, g] = await Promise.all(TYPES.map(async (t) => (await list(t)).map(({ id, sort, ...x }) => x)));
    s.range = s.range.map((c) => ({ ...c, items: p.filter((i) => i.category === c.t) }));
    s.projectList = pj;
    s.gallery = g;
  } catch (e) { console.error('DB unavailable, using site.json:', e.message); }
  return s;
}
