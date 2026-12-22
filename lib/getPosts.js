import { list } from './content';
import { POSTS } from './posts';

const slugify = (t) =>
  t.toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'post';

export async function getPosts() {
  try {
    const used = new Set();

    const rows = (await list('blogs')).map((r) => {
      const base = slugify(r.title);
      let slug = base;

      for (let n = 2; used.has(slug); n++) {
        slug = base + '-' + n;
      }

      used.add(slug);

      return {
        ...r,
        id: slug,
        body: (r.text || '').split(/\r?\n\s*\r?\n/)
      };
    });

    if (rows.length) {
      return rows.reverse();
    }
  } catch (e) {
    console.error(e.message);
  }

  return POSTS;
}