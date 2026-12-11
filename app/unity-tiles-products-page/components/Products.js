'use client';
import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

/* ===== Edit product details here. Order matches "range" in data/site.json ===== */
const DETAILS = [
  { text: 'Transform every wall with ceramic, digital and designer tiles for living rooms, kitchens and bathrooms.',
    types: ['Ceramic Wall Tiles', 'Digital / HD Prints', 'Kitchen Backsplash', 'Bathroom Wall', 'Elevation Tiles', 'Moroccan & Mosaic'],
    gallery: ['/images/Layer7.png', '/images/moroccan-2.jpeg'] },
  { text: 'Hard-wearing floors in every finish, from glossy vitrified slabs to natural stone and wood looks.',
    types: ['Vitrified Tiles', 'GVT / PGVT', 'Large Format Slabs', 'Wooden Finish', 'Stone Finish', 'Parking & Outdoor'],
    gallery: ['/images/Rectangle9.png', '/images/Rectangle16.png'] },
  { text: 'Everything for a strong, clean and long-lasting installation, with expert advice on the right product.',
    types: ['Tile Adhesives', 'Epoxy Grout', 'Cement Grout', 'Spacers & Levelling', 'Waterproofing', 'Tile Cleaners'],
    gallery: [] },
  { text: 'Premium taps, showers and fittings that bring style and reliable performance to every bathroom and kitchen.',
    types: ['Basin Mixers', 'Wall Mixers', 'Rain Showers', 'Health Faucets', 'Kitchen Sinks & Taps', 'Bath Accessories'],
    gallery: ['/images/bath.jpg'] },
  { text: 'Contemporary, hygienic sanitaryware to complete the look of your bathroom.',
    types: ['Wall-Hung Closets', 'Floor-Mounted Closets', 'Wash Basins', 'Counter-Top Basins', 'Urinals', 'Concealed Cisterns'],
    gallery: ['/images/bath.jpg'] }
];

export const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

function useInView(th = 0.2) {
  const r = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: th });
    r.current && o.observe(r.current);
    return () => o.disconnect();
  }, [th]);
  return [r, v];
}
function R({ className = '', delay = 0, children }) {
  const [r, v] = useInView();
  return <div ref={r} className={`rv ${v ? 'in' : ''} ${className}`} style={{ transitionDelay: delay + 'ms' }}>{children}</div>;
}

function Category({ c, k, d }) {
  const det = DETAILS[k] || { text: c.s, types: [], gallery: [] };
  const imgs = [c.image, ...det.gallery];
  const [cur, setCur] = useState(0);
  const [r, v] = useInView(0.25);
  const wa = `https://wa.me/${d.whatsapp}?text=${encodeURIComponent('Hi Unity Tiles, I would like details about ' + c.t + '.')}`;
  return (
    <section id={slug(c.t)} ref={r} className={`pr-cat ${k % 2 ? 'flip' : ''} ${v ? 'in' : ''}`}>
      <div className="pr-media">
        {imgs.map((s, i) => <img key={s} src={s} alt={i ? '' : c.t} loading="lazy" className={'img ' + (i === cur ? 'on' : '')} />)}
        <span className="pr-no">0{k + 1}</span>
        {imgs.length > 1 && (
          <div className="pr-thumbs">
            {imgs.map((s, i) => (
              <button key={s} aria-label={'View image ' + (i + 1)} className={i === cur ? 'on' : ''} onClick={() => setCur(i)}>
                <img src={s} alt="" loading="lazy" className="img" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="pr-text">
        <p className="eyebrow">{c.s.toUpperCase()}</p>
        <h2 className="serif">{c.t}</h2>
        <span className="pr-bar" />
        <p className="pr-desc">{det.text}</p>
        <ul className="pr-types">
          {det.types.map((t, i) => <li key={t} style={{ transitionDelay: 400 + i * 80 + 'ms' }}><span />{t}</li>)}
        </ul>
        <div className="btns">
          <a className="btn maroon" href={wa}>Enquire on WhatsApp →</a>
          <a className="btn ghost dark" href="/#contact">Visit Showroom</a>
        </div>
      </div>
    </section>
  );
}

export default function Products({ d }) {
  const [act, setAct] = useState(slug(d.range[0].t));
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAct(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.pr-cat').forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);

  return (
    <>
      <Header d={d} active="Products" />

      <section className="pr-hero">
        <video className="pr-vid" src="/images/tiles-showroom.mp4" poster="/images/hero1.png" autoPlay muted loop playsInline />
        <div className="pr-hcopy">
          <p className="pr-crumb"><a href="/">Home</a> <span>/</span> Products</p>
          <h1 className="serif">
            {['Everything', 'for', 'Your', 'Space'].map((w, i) => (
              <span className="pr-w" key={w}><span style={{ animationDelay: i * 110 + 'ms' }}>{w}</span></span>
            ))}
          </h1>
          <p className="pr-sub">Tiles, adhesives, CP fittings and sanitaryware from top brands, all under one roof.</p>
        </div>
      </section>

      <nav className="pr-tabs" aria-label="Product categories">
        {d.range.map((c) => (
          <a key={c.t} href={'#' + slug(c.t)} className={act === slug(c.t) ? 'on' : ''}>{c.t}</a>
        ))}
      </nav>

      <div className="pr-list">
        {d.range.map((c, k) => <Category key={c.t} c={c} k={k} d={d} />)}
      </div>

      <section className="pr-cta">
        <R className="wrap">
          <h2 className="serif">Can’t Decide? We’ll Help You Choose</h2>
          <p>See every finish in person at our display showrooms in {d.showrooms.map((s) => s.name).join(' and ')}.</p>
          <div className="btns">
            <a className="btn maroon" href={'tel:' + d.tel}>Call {d.phone}</a>
            <a className="btn ghost" href={'https://wa.me/' + d.whatsapp}>Enquire on WhatsApp</a>
          </div>
        </R>
      </section>

      <Footer />
    </>
  );
}
