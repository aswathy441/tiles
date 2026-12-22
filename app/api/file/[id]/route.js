import { query } from '../../../../lib/db';

export async function GET(_, { params }) {
  const f = (await query('SELECT type, data FROM files WHERE id = ?', [params.id]))[0];
  if (!f) return new Response('Not found', { status: 404 });
  return new Response(f.data, { headers: { 'Content-Type': f.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
