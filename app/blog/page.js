import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogHero from '../../components/BlogHero';
import Reveal from '../../components/Reveal';
import { readSite } from '../../lib/content';
import { getPosts } from '../../lib/getPosts';
import '../gallery/gallery.css';
import './blog.css';

export const metadata = { title: 'Blog | Unity Tiles', alternates: { canonical: '/blog' } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const posts = await getPosts();
  const d = readSite();
  const photos = d.gallery.filter((g) => !/\.(mp4|webm)$/i.test(g.src));
  return (
    <>
      <Header d={d} active="Blog" />
      <BlogHero photos={photos} crumb="Blog" words={['Our', 'Blog']} sub="Ideas and guides for tiles, bathrooms and finished spaces." />
      <section className="bl-grid">
        {posts.map((p, k) => (
          <Reveal key={p.id} delay={k * 120}>
            <Link href={'/blog/' + p.id} className="bl-card">
              <div><img src={p.image || photos[k % photos.length].src} alt="" loading="lazy" />{p.tag && <em>{p.tag}</em>}</div>
              <h2 className="serif">{p.title}</h2>
              <p>{p.intro}</p>
              <span>Read article <i aria-hidden>→</i></span>
            </Link>
          </Reveal>
        ))}
      </section>
      <Footer />
    </>
  );
}