import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { readSite } from '../../../lib/content';
import { getPosts } from '../../../lib/getPosts';
import '../blog.css';

export const dynamic = 'force-dynamic';

export default async function Page({ params }) {
  const p = (await getPosts()).find((x) => x.id === decodeURIComponent(params.id));
  if (!p) notFound();
  const d = readSite();
  return (
    <>
      <Header d={d} active="Blog" />
      <section className="bp-head">
        {p.tag && <small>{p.tag}</small>}
        <h1 className="serif">{p.title}</h1>
        <p>{p.intro}</p>
      </section>
      <article className="bp-body">
        {p.image && <img src={p.image} alt={p.title} />}
        {p.body.map((t, i) => <p key={i}>{t}</p>)}
        <div className="bp-back"><Link href="/blog">← Back to all articles</Link></div>
      </article>
      <Footer />
    </>
  );
}