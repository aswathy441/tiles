
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';

/* Category descriptions and existing gallery images */

/* Category descriptions and existing gallery images */
const DETAILS = [
  {
    text: 'Choose wall tiles for bathrooms, kitchens and outdoor walls. See designs at our showrooms or ask on WhatsApp',
    gallery: ['/images/kitchen.jpg', '/images/outdoor.jpg'],
  },
  {
    text: 'See vitrified, ceramic, wooden and rustic floor tiles for every room. Visit our showrooms or ask for options on WhatsApp.',
    gallery: ['/images/Rectangle9.png', '/images/Rectangle16.png'],
  },
  {
    text: 'Tile adhesives, epoxy grout, waterproofing and spacers in Kodakara and Alathur. Ask which suits your surface.',
    gallery: ['/images/Quality2.png', '/images/Quality3.png'],
  },
  {
    text: 'Faucets, pillar taps and overhead showers for bathroom and kitchen. See options at Unity Tiles or WhatsApp us.',
    gallery: ['/images/bath.jpg'],
  },
  {
    text: 'Wash basins, water closets and bath tubs at Unity Tiles. Visit our showroom or ask about models on WhatsApp.',
    gallery: ['/images/bath.jpg'],
  },
];

/* Category page URLs */
const PRODUCT_LINKS = {
  'Wall Tiles': '/products/wall-tiles',
  'Floor Tiles': '/products/floor-tiles',
  'Tile Adhesives & Accessories': '/products/adhesives-epoxy',
  'CP Fittings': '/products/cp-fittings',
  Sanitaryware: '/products/sanitaryware',
};

export const slug = (t) =>
  t.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

const getWhatsAppNumber = (number) =>
  String(number || '').replace(/\D/g, '');

function useInView(th = 0.2) {
  const r = useRef(null);
  const [v, setV] = useState(false);

  useEffect(() => {
    const el = r.current;
    if (!el) return;

    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          o.disconnect();
        }
      },
      { threshold: th }
    );

    o.observe(el);
    return () => o.disconnect();
  }, [th]);

  return [r, v];
}

function R({ className = '', delay = 0, children }) {
  const [r, v] = useInView();

  return (
    <div
      ref={r}
      className={`rv ${v ? 'in' : ''} ${className}`}
      style={{ transitionDelay: delay + 'ms' }}
    >
      {children}
    </div>
  );
}

function Category({ c, k, d, open }) {
  const det = DETAILS[k] || { text: c.s, gallery: [] };
  const items = c.items || [];
  const imgs = [c.image, ...det.gallery].filter(Boolean);
  const [cur, setCur] = useState(0);
  const [r, v] = useInView(0.25);

  const categoryUrl = PRODUCT_LINKS[c.t];
  const whatsappNumber = getWhatsAppNumber(d.whatsapp);

  const wa = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Unity Tiles, I would like details about ' + c.t + '.'
  )}`;

  return (
    <section
      id={slug(c.t)}
      ref={r}
      className={`pr-cat ${k % 2 ? 'flip' : ''} ${v ? 'in' : ''}`}
    >
      <div className="pr-media">
        {imgs.map((s, i) => (
          <img
            key={s}
            src={s}
            alt={i === 0 ? c.t : `${c.t} design ${i + 1}`}
            loading="lazy"
            className={'img ' + (i === cur ? 'on' : '')}
          />
        ))}

        <span className="pr-no">0{k + 1}</span>

        {imgs.length > 1 && (
          <div className="pr-thumbs">
            {imgs.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-label={'View image ' + (i + 1)}
                className={i === cur ? 'on' : ''}
                onClick={() => setCur(i)}
              >
                <img src={s} alt="" loading="lazy" className="img" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pr-text">
        <p className="eyebrow">{c.s.toUpperCase()}</p>

        <h2 className="serif">
          {categoryUrl ? (
            <Link href={categoryUrl}>{c.t}</Link>
          ) : (
            c.t
          )}
        </h2>

        <span className="pr-bar" />

        <p className="pr-desc">{det.text}</p>

        <div className="btns">
          <a
            className="btn maroon"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp →
          </a>

          {categoryUrl && (
            <Link className="btn ghost dark" href={categoryUrl}>
              View {c.t} →
            </Link>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <Carousel
          items={items}
          fallback={c.image}
          cat={c.t}
          open={open}
        />
      )}
    </section>
  );
}

function Carousel({ items, fallback, cat, open }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState([true, false]);

  const check = () => {
    const el = ref.current;
    if (!el) return;

    setEdge([
      el.scrollLeft < 8,
      el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    ]);
  };

  useEffect(() => {
    check();
    window.addEventListener('resize', check);

    return () => window.removeEventListener('resize', check);
  }, []);

  const go = (dir) => {
    const el = ref.current;
    if (!el) return;

    el.scrollBy({
      left: dir * el.clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  return (
    <div className="pr-car">
      <div className="pr-carhead">
        <h3 className="serif">Explore {cat}</h3>

        {!(edge[0] && edge[1]) && (
          <div className="pr-arrows">
            <button
              type="button"
              aria-label="Previous"
              disabled={edge[0]}
              onClick={() => go(-1)}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next"
              disabled={edge[1]}
              onClick={() => go(1)}
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div className="pr-track" ref={ref} onScroll={check}>
        {items.map((it, i) => (
          <button
            type="button"
            key={it.name}
            className="pr-item"
            style={{
              transitionDelay: 300 + i * 90 + 'ms',
            }}
            onClick={() =>
              open({
                ...it,
                image: it.image || fallback,
                cat,
              })
            }
          >
            <span className="pr-iimg">
              <img
                src={it.image || fallback}
                alt={it.name}
                loading="lazy"
                className="img"
              />
            </span>

            <span className="pr-iname">
              {it.name}
              <em>→</em>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Modal({ it, d, close }) {
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') close();
    };

    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [close]);

  const whatsappNumber = getWhatsAppNumber(d.whatsapp);

  const wa = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Unity Tiles, I would like details about ' +
      it.name +
      ' (' +
      it.cat +
      ').'
  )}`;

  return (
    <div className="pr-modal" onClick={close}>
      <div
        className="pr-mbox"
        role="dialog"
        aria-modal="true"
        aria-label={it.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="pr-x"
          aria-label="Close"
          onClick={close}
        >
          ×
        </button>

        <div className="pr-mimg">
          <img src={it.image} alt={it.name} className="img" />
        </div>

        <div className="pr-mtext">
          <p className="eyebrow">{it.cat.toUpperCase()}</p>

          <h3 className="serif">{it.name}</h3>

          {it.text && <p>{it.text}</p>}

          <div className="btns">
            <a
              className="btn maroon"
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp →
            </a>

            <a className="btn ghost dark" href={'tel:' + d.tel}>
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products({ d }) {
  const [act, setAct] = useState(
    d.range?.[0] ? slug(d.range[0].t) : ''
  );

  const [sel, setSel] = useState(null);

  useEffect(() => {
    const sections = document.querySelectorAll('.pr-cat');

    const o = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            setAct(e.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((el) => o.observe(el));

    return () => o.disconnect();
  }, []);

  const whatsappNumber = getWhatsAppNumber(d.whatsapp);

  const generalWhatsApp =
    'https://wa.me/' +
    whatsappNumber +
    '?text=' +
    encodeURIComponent(
      'Hi Unity Tiles, I would like to know more about your products.'
    );

  return (
    <>
      <Header d={d} active="Products" />

      <section className="pr-hero">
        <video
          className="pr-vid"
          src="/images/tiles-showroom.mp4"
          poster="/images/hero1.png"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="pr-hcopy">
          <p className="pr-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            Products
          </p>

          <h1 className="serif">Our Products</h1>

          <p className="pr-sub">
            Browse wall tiles, floor tiles, adhesives, CP fittings and
            sanitaryware. Ask about designs and availability on WhatsApp.
          </p>
        </div>
      </section>

      <nav className="pr-tabs" aria-label="Product categories">
        {d.range.map((c) => (
          <a
            key={c.t}
            href={'#' + slug(c.t)}
            className={act === slug(c.t) ? 'on' : ''}
          >
            {c.t}
          </a>
        ))}

        <a href="#catalogues">📄 Price Catalogues</a>
      </nav>

      <div className="pr-list">
        {d.range.map((c, k) => (
          <Category
            key={c.t}
            c={c}
            k={k}
            d={d}
            open={setSel}
          />
        ))}
      </div>

      {/* PRICE CATALOGUES SECTION */}
      <section id="catalogues" className="pr-docs">
        <div className="wrap">
          <p className="eyebrow">DOWNLOADS</p>
          <h2 className="serif">Price Catalogues</h2>

          <div className="pr-doclist">
            {[
              ['GROHE Bau', 'Pricing Catalogue 2026', 'grohe-bau-2026.pdf', '12 MB'],
              ['American Standard', 'Pricing Guide 2026-27', 'american-standard-2026.pdf', '6 MB'],
            ].map(([name, sub, file, size]) => (
              <div className="pr-doc" key={file}>
                <h3 className="serif">{name}</h3>
                <p>{sub} · PDF, {size}</p>

                <div className="btns">
                  <a
                    className="btn maroon"
                    href={'/catalogues/' + file}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                  </a>

                  <a
                    className="btn ghost dark"
                    href={'/catalogues/' + file}
                    download
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pr-cta">
        <R className="wrap">
          <h2 className="serif">
            Can’t Decide? We’ll Help You Choose
          </h2>

          <p>
            See every finish in person at our display showrooms in{' '}
            {d.showrooms.map((s) => s.name).join(' and ')}.
          </p>

          <div className="btns">
            <a className="btn maroon" href={'tel:' + d.tel}>
              Call {d.phone}
            </a>

            <a
              className="btn ghost"
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </R>
      </section>

      <Footer />

      {sel && (
        <Modal
          it={sel}
          d={d}
          close={() => setSel(null)}
        />
      )}
    </>
  );
}
