import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';

const date = (n) => new Date(Number(n)).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Blog({ d, posts, post }) {
  return (
    <>
      <Header d={d} active="Blog" />
      <section className="bl-hero">
        {post ? <><p>{date(post.sort)}</p><h1 className="serif">{post.title}</h1></> : <><p>Ideas and guides</p><h1 className="serif">Our <em>Blog</em></h1></>}
      </section>
      {post ? (
        <article className="bl-post">
          <img src={post.image} alt={post.title} />
          <div>{post.text}</div>
          <Link href="/blog">← All posts</Link>
        </article>
      ) : (
        <section className="bl-grid">
          {!posts.length && <p>New posts are coming soon.</p>}
          {posts.map((b) => (
            <Link key={b.id} href={'/blog/' + b.id} className="bl-card">
              <img src={b.image} alt="" loading="lazy" />
              <small>{date(b.sort)}</small>
              <h2 className="serif">{b.title}</h2>
              <span>Read more →</span>
            </Link>
          ))}
        </section>
      )}
      <Footer />
    </>
  );
}
