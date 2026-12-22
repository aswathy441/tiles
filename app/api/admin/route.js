
import fs from 'fs';
import path from 'path';

const f = path.join(process.cwd(), 'data/site.json');

const ok = (r) => {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.error('ADMIN_PASSWORD is not configured');
    return false;
  }

  return r.headers.get('x-admin-password') === password;
};

export async function GET(r) {
  if (!ok(r)) {
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }

  try {
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    return Response.json(data);
  } catch {
    return Response.json({ error: 'Unable to read website data' }, { status: 500 });
  }
}

export async function PUT(r) {
  if (!ok(r)) {
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }

  try {
    const b = await r.json();

    if (
      !b ||
      typeof b !== 'object' ||
      Array.isArray(b) ||
      !Array.isArray(b.hero) ||
      !Array.isArray(b.faqs)
    ) {
      return Response.json(
        { error: 'Invalid data structure' },
        { status: 400 }
      );
    }

    fs.writeFileSync(f, JSON.stringify(b, null, 2));

    return Response.json({ ok: true });

  } catch {
    return Response.json({ error: 'Invalid data or save failed' }, { status: 400 });
  }
}
