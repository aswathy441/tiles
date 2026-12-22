import { randomUUID } from 'crypto';
import { query, isAdmin } from '../../../../lib/db';
import { TYPES, FIELDS, seed, list, toRow, readSite } from '../../../../lib/content';

const REQUIRED = { products: ['name', 'category', 'image'], projects: ['title', 'type', 'image'], blogs: ['title', 'intro', 'image', 'text'],gallery: ['src', 'cat'] };

const fail = (error, status = 400) => Response.json({ error }, { status });

async function handle(req, { params }) {
  const t = params.type;
  if (!isAdmin(req)) return fail('Wrong password', 401);
  if (!TYPES.includes(t)) return fail('Not found', 404);
  try {
    await seed();
    const id = new URL(req.url).searchParams.get('id');
    if (req.method === 'GET') return Response.json({ items: await list(t), categories: readSite().range.map((c) => c.t) });
    if (req.method === 'DELETE') { await query('DELETE FROM ?? WHERE id = ?', [t, id]); return Response.json({ ok: true }); }
    const b = await req.json();
    const missing = REQUIRED[t].filter((f) => !String(b[f] || '').trim());
    if (missing.length) return fail('Please fill: ' + missing.join(', '));
    const tooLong = FIELDS[t].filter((f) => !['text', 'images', 'products'].includes(f) && String(b[f] || '').length > 500);
    if (tooLong.length) return fail('Too long: ' + tooLong.join(', '));
    if (req.method === 'PUT') await query('UPDATE ?? SET ? WHERE id = ?', [t, toRow(t, b), id]);
    else await query('INSERT INTO ?? SET ?', [t, { ...toRow(t, b), id: randomUUID(), sort: Date.now() }]);
    return Response.json({ ok: true });
  } catch (e) { console.error(e); return fail('Database error: ' + e.message, 500); }
}
export { handle as GET, handle as POST, handle as PUT, handle as DELETE };
