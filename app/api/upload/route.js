import { randomUUID } from 'crypto';
import { query, isAdmin } from '../../../lib/db';

export async function POST(req) {
  if (!isAdmin(req)) return Response.json({ error: 'Wrong password' }, { status: 401 });
  const f = (await req.formData()).get('file');
  if (!f || !['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 4e6)
    return Response.json({ error: 'Use a JPG, PNG or WEBP photo under 4 MB' }, { status: 400 });
  try {
    const id = randomUUID();
    await query('INSERT INTO files SET ?', [{ id, type: f.type, data: Buffer.from(await f.arrayBuffer()) }]);
    return Response.json({ url: '/api/file/' + id });
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }); }
}
