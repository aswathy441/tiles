
import fs from 'fs';
import path from 'path';
import { query } from './db';

export const TYPES = ['products', 'projects', 'gallery', 'blogs'];

export const readSite = () =>
  JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), 'data/site.json'),
      'utf8'
    )
  );

// Copy existing site.json data into database only once
export async function seed() {
  const s = readSite();

  const initial = {
    products: s.range.flatMap((c) =>
      (c.items || []).map((i) => ({
        ...i,
        category: c.t
      }))
    ),
    projects: s.projectList || [],
    gallery: s.gallery || [],
    blogs: []
  };

  for (const t of TYPES) {
    const existing = await query(
      'SELECT 1 FROM meta WHERE name = ?',
      [t]
    );

    if (existing.length) continue;

    for (const [n, doc] of initial[t].entries()) {
      await query(
        'INSERT IGNORE INTO ?? SET ?',
        [
          t,
          {
            ...toRow(t, doc),
            id: `seed-${t}-${n}`,
            sort: n
          }
        ]
      );
    }

    await query(
      'INSERT IGNORE INTO meta SET name = ?',
      [t]
    );
  }
}

export const FIELDS = {
  products: ['name', 'category', 'image', 'text'],

  projects: [
    'title',
    'location',
    'type',
    'image',
    'images',
    'text',
    'products'
  ],

  blogs: [
    'title',
    'tag',
    'intro',
    'image',
    'text'
  ],

  gallery: [
    'src',
    'cat',
    'caption'
  ]
};

const ARRAYS = ['images', 'products'];

const isArray = (t, f) =>
  t === 'projects' && ARRAYS.includes(f);

export const toRow = (t, doc) =>
  Object.fromEntries(
    FIELDS[t].map((f) => [
      f,
      isArray(t, f)
        ? JSON.stringify([].concat(doc[f] || []).map(String))
        : String(doc[f] || '').trim()
    ])
  );

// Read records from database
export async function list(t) {
  const rows = await query(
    'SELECT * FROM ?? ORDER BY sort',
    [t]
  );

  return rows.map((r) =>
    Object.fromEntries(
      Object.entries(r).map(([f, v]) => [
        f,
        isArray(t, f)
          ? JSON.parse(v || '[]')
          : v
      ])
    )
  );
}

// Get website content from database
export async function getSite() {
  const s = readSite();

  // Products
  try {
    const products = await list('products');

    s.range = s.range.map((c) => ({
      ...c,
      items: products
        .filter((i) => i.category === c.t)
        .map(({ id, sort, ...x }) => x)
    }));
  } catch (e) {
    console.error('Products database error:', e);
  }

  // Projects
  try {
    const projects = await list('projects');

    s.projectList = projects.map(
      ({ id, sort, ...x }) => x
    );
  } catch (e) {
    console.error('Projects database error:', e);
  }

  // Gallery
  try {
    const gallery = await list('gallery');

    s.gallery = gallery.map(
      ({ id, sort, ...x }) => x
    );
  } catch (e) {
    console.error('Gallery database error:', e);
  }

  return s;
}
