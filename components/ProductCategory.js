'use client';

import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

function Reveal({ delay = 0, children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={'rv ' + (on ? 'in' : '')}
      style={{ transitionDelay: delay + 'ms' }}
    >
      {children}
    </div>
  );
}

export default function ProductCategory({ d, cat, seo, others }) {
  const items = cat.items || [];

  const whatsappNumber = String(d.whatsapp || d.phone || '')
    .replace(/\D/g, '');

  const whatsappLink = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const categoryMessage =
    `Hi Unity Tiles, I would like details about ${seo.h1}. Please share available designs, sizes and prices.`;

  const phoneNumber = String(d.tel || d.phone || '')
    .replace(/[^\d+]/g, '');

  return (
    <>
      <Header d={d} active="Products" />

      {/* HERO */}
      <section className="pr-hero pc-hero">
        <img className="pc-bg" src={cat.image} alt={seo.h1} />

        <div className="pr-hcopy">
          <p className="pr-crumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/products">Products</a>
            <span>/</span>
            {seo.h1}
          </p>

          <h1 className="serif">
            {seo.h1.split(' ').map((word, index) => (
              <span className="pr-w" key={index}>
                {index > 0 && ' '}
                <span style={{ animationDelay: index * 110 + 'ms' }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {cat.s && <p className="pr-sub">{cat.s}</p>}

          <a
            className="btn maroon"
            href={whatsappLink(categoryMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      {(seo.intro || []).length > 0 && (
        <section className="pc-intro">
          <Reveal>
            <span className="pr-bar" />

            {seo.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>
        </section>
      )}

      {/* PRODUCT ITEMS */}
      <section className="pc-grid" aria-label={seo.h1 + ' range'}>
        {items.map((item, index) => (
          <Reveal key={item.name} delay={(index % 4) * 90}>
            <article className="pc-card">
              <div className="pc-img">
                <img
                  className="img"
                  src={item.image || cat.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="pc-body">
                <h2 className="serif">{item.name}</h2>

                {item.text && <p>{item.text}</p>}

                <a
                  href={whatsappLink(
                    `Hi Unity Tiles, I would like details about ${item.name} in your ${seo.h1} collection.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* RELATED CATEGORIES */}
      <section className="pc-more">
        <Reveal>
          <h2 className="serif">Explore More Products</h2>

          <div className="pc-links">
            {others.map((other) => (
              <a key={other.slug} href={'/products/' + other.slug}>
                {other.t}
              </a>
            ))}

            <a href="/products">All Products</a>
          </div>
        </Reveal>
      </section>

      {/* SHOWROOM CONTACT */}
      <section className="pr-cta">
        <Reveal>
          <div className="wrap">
            <h2 className="serif">See {seo.h1} in Person</h2>

            <p>
              Visit our display showrooms in Kodakara (Thrissur)
              and Erimayur (Palakkad).
            </p>

            <div className="btns">
              <a className="btn maroon" href={'tel:' + phoneNumber}>
                Call {d.phone}
              </a>

              <a
                className="btn ghost"
                href={whatsappLink(categoryMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </div>

            <p className="pc-branches">
              <a href="/locations/thrissur">Kodakara showroom</a>
              {' · '}
              <a href="/locations/palakkad">Erimayur showroom</a>
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}