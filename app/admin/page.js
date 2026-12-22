'use client';
import { useState } from 'react';
import './admin.css';

// [key, label, kind]
const SECTIONS = {
  products: { label: 'Products', one: 'product', fields: [['name', 'Product name'], ['category', 'Category', 'select'], ['image', 'Photo', 'photo'], ['text', 'Description', 'area']] },
  projects: { label: 'Projects', one: 'project', fields: [['title', 'Project title'], ['location', 'Location'], ['type', 'Type (Bathroom, Residential…)'], ['image', 'Cover photo', 'photo'], ['images', 'More photos', 'photos'], ['text', 'Description', 'area'], ['products', 'Products used', 'checks']] },
  blogs: { label: 'Blog', one: 'blog post', fields: [['title', 'Title'], ['tag', 'Label'], ['intro', 'Short summary'], ['image', 'Cover photo', 'photo'], ['text', 'Article', 'area']] },
  gallery: { label: 'Gallery', one: 'gallery item', fields: [['src', 'Photo', 'photo'], ['cat', 'Category (Showroom, Bathroom…)'], ['caption', 'Caption']] }
};

export default function Admin() {
  const [pw, setPw] = useState('');
  const [tab, setTab] = useState(null);
  const [data, setData] = useState({ items: [], categories: [] });
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
const [cat, setCat] = useState('All');
const [page, setPage] = useState(1);
  async function call(url, opt = {}) {
    const r = await fetch(url, { ...opt, headers: { 'x-admin-password': pw } });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Something went wrong');
    return j;
  }
  async function run(fn) {
    setBusy(true); setMsg('');
    try { await fn(); } catch (e) { setMsg(e.message); }
    setBusy(false);
  }
  const open = (t) => run(async () => { setData(await call('/api/content/' + t)); setTab(t); setForm(null); });
  const save = (e) => { e.preventDefault(); run(async () => {
    await call(`/api/content/${tab}${form.id ? '?id=' + form.id : ''}`, { method: form.id ? 'PUT' : 'POST', body: JSON.stringify(form) });
    setData(await call('/api/content/' + tab)); setForm(null); setMsg('Saved');
  }); };
  const remove = (it) => window.confirm('Delete this item?') && run(async () => {
    await call(`/api/content/${tab}?id=${it.id}`, { method: 'DELETE' });
    setData(await call('/api/content/' + tab)); setMsg('Deleted');
  });
  const upload = (key, many, files) => run(async () => {
    for (const file of files) {
      const body = new FormData(); body.append('file', file);
      const { url } = await call('/api/upload', { method: 'POST', body });
      setForm((f) => ({ ...f, [key]: many ? [...(f[key] || []), url] : url }));
    }
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
const logout = () => {
  setPw('');
  setTab(null);
  setForm(null);
  setData({ items: [], categories: [] });
  setMsg('');
};
  if (!tab) return (
    <div className="ad-login">
      <form onSubmit={(e) => { e.preventDefault(); open('products'); }}>
        <h1>Unity Tiles</h1><p>Sign in to manage your website</p>
        <input type="password" placeholder="Admin password" aria-label="Admin password" value={pw} onChange={(e) => setPw(e.target.value)} />
        <button className="ad-main" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <p role="alert">{msg}</p>
      </form>
    </div>
  );

  const s = SECTIONS[tab];
  const groupOf = (it) => it.category || it.cat || it.type || it.tag || 'Blog';
const groups = ['All', ...new Set(data.items.map(groupOf))];
const active = groups.includes(cat) ? cat : 'All';
const shown = data.items.filter((it) => active === 'All' || groupOf(it) === active).reverse();
const pages = Math.max(1, Math.ceil(shown.length / 8));
const current = Math.min(page, pages);
const visible = shown.slice((current - 1) * 8, current * 8);
  const field = ([k, label, kind]) => {
    const v = form[k] || '';
    if (kind === 'area') return <textarea rows={3} value={v} onChange={(e) => set(k, e.target.value)} />;
    if (kind === 'select') return <select value={v} onChange={(e) => set(k, e.target.value)}><option value="">Choose…</option>{data.categories.map((c) => <option key={c}>{c}</option>)}</select>;
    if (kind === 'checks') return <span className="ad-checks">{data.categories.map((c) => <label key={c}><input type="checkbox" checked={[].concat(v).includes(c)} onChange={(e) => set(k, e.target.checked ? [...[].concat(v || []), c] : [].concat(v).filter((x) => x !== c))} />{c}</label>)}</span>;
    if (kind === 'photo') return <><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(k, false, e.target.files)} /><input placeholder="or a path like /images/bath.jpg" value={v} onChange={(e) => set(k, e.target.value)} />{v && !v.endsWith('.mp4') && <img src={v} alt="" />}</>;
    if (kind === 'photos') return <><input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(k, true, e.target.files)} /><span className="ad-thumbs">{[].concat(v || []).map((u) => <button type="button" key={u} title="Remove photo" onClick={() => set(k, v.filter((x) => x !== u))}><img src={u} alt="Remove" /></button>)}</span></>;
    return <input value={v} onChange={(e) => set(k, e.target.value)} />;
  };

  return (
    <div className="ad">
           <aside>
        <h1>Unity Tiles</h1>
        {Object.entries(SECTIONS).map(([k, x]) => <button key={k} className={k === tab ? 'on' : ''} onClick={() => open(k)}>{x.label}</button>)}
        <button type="button" onClick={logout} style={{ marginTop: 'auto' }}>Sign out</button>
      </aside>
      <main>
        <header><h2>{s.label} <small>{data.items.length}</small></h2><button className="ad-main" onClick={() => setForm({})}>Add {s.one}</button></header>
        <p role="status">{busy ? 'Please wait…' : msg}</p>
        {form && (
          <form className="ad-form" onSubmit={save}>
            {s.fields.map((f) => <div key={f[0]}><b>{f[1]}</b>{field(f)}</div>)}
            <div className="ad-row"><button className="ad-main" disabled={busy}>Save</button><button type="button" onClick={() => setForm(null)}>Cancel</button></div>
          </form>
        )}
        {!data.items.length && <p>Nothing here yet. Add your first {s.one}.</p>}
       <nav className="ad-tabs">
  {groups.map((g) => <button type="button" key={g} className={g === active ? 'on' : ''} onClick={() => { setCat(g); setPage(1); }}>{g}</button>)}
</nav>
<ul className="ad-list">
  {visible.map((it) => {
    const src = it.image || it.src;
    return (
      <li key={it.id}>
        {src.endsWith('.mp4') ? <video src={src} muted /> : <img src={src} alt="" loading="lazy" />}
        <div><h3>{it.name || it.title || it.caption || it.cat}</h3><p>{groupOf(it)}</p></div>
        <button type="button" onClick={() => { setForm(it); window.scrollTo(0, 0); }}>Edit</button>
        <button type="button" className="del" onClick={() => remove(it)}>Delete</button>
      </li>
    );
  })}
</ul>
{pages > 1 && (
  <div className="ad-pages">
    <button type="button" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
    <span>Page {current} of {pages}</span>
    <button type="button" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
  </div>
)}
      </main>
    </div>
  );
}
