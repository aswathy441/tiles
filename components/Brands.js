'use client';
import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

/* Brand names, logos and an optional "about" line come from "brands" in data/site.json */
const PROMISE = [
  ['Genuine Products', 'Sourced through authorised channels'],
  ['Brand Warranty', 'Manufacturer warranty where applicable'],
  ['Wide Choice', 'Many brands to compare side by side'],
  ['Expert Advice', 'Help choosing the right brand for your budget']
];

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

function Card({ b, k, d, on }) {
  const tilt = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', -y * 14 + 'deg'); el.style.setProperty('--ry', x * 16 + 'deg');
    el.style.setProperty('--mx', (x + 0.5) * 100 + '%'); el.style.setProperty('--my', (y + 0.5) * 100 + '%');
  };
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  const wa = `https://wa.me/${d.whatsapp}?text=${encodeURIComponent('Hi Unity Tiles, I would like details about ' + b.name + ' products.')}`;
  return (
    <R className="br-cell" delay={k * 130}>
      <div className="br-float" style={{ animationDelay: k * -0.7 + 's' }}>
        <div className={'br-card' + (on ? ' on' : '')} onMouseMove={tilt} onMouseLeave={reset}>
          <div className="br-in">
            <span className="br-idx">{String(k + 1).padStart(2, '0')}</span>
            <div className="br-logo"><img src={b.logo} alt={b.name} loading="lazy" /></div>
            <div className="br-info">
              <h3 className="serif">{b.name}</h3>
              <p>{b.about || 'See the full ' + b.name + ' range at our showroom.'}</p>
              <a href={wa} className="br-link">Enquire <span>→</span></a>
            </div>
          </div>
        </div>
      </div>
    </R>
  );
}

export default function Brands({ d }) {
  const row = [...d.brands, ...d.brands, ...d.brands];
  const [spot, setSpot] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSpot((i) => (i + 1) % d.brands.length), 2200);
    return () => clearInterval(t);
  }, [d.brands.length]);
  return (
    <>
      <Header d={d} active="Brands" />

      <section className="br-hero">
        {/* Change the banner background image here */}
        <img className="br-hbg" src="/images/her3.png" alt="" />
        <div className="br-grid" aria-hidden>{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ animationDelay: (i % 6) * 0.25 + Math.floor(i / 6) * 0.4 + 's' }} />)}</div>
        <div className="br-hcopy">
          <p className="br-crumb"><a href="/">Home</a> <span>/</span> Brands</p>
          <h1 className="serif">
            {['Top', 'Brands'].map((w, i) => <span className="br-w" key={w}><span style={{ animationDelay: i * 120 + 'ms' }}>{w}</span>{' '}</span>)}
            <br />
            {['Under', 'One', 'Roof'].map((w, i) => <span className="br-w gold" key={w}><span style={{ animationDelay: 300 + i * 120 + 'ms' }}>{w}</span>{' '}</span>)}
          </h1>
          <p className="br-sub">Trusted national and international names in tiles, adhesives, CP fittings and sanitaryware.</p>
        </div>
      </section>

      <div className="br-marquee" aria-hidden>
        <div className="br-track">{row.map((b, k) => <img key={k} src={b.logo} alt="" />)}</div>
        <div className="br-track rev">{row.map((b, k) => <img key={k} src={b.logo} alt="" />)}</div>
      </div>

      <section className="br-sec">
        {/* Change the Brands We Carry background image here */}
        <img className="br-sbg" src="/images/Rectangle17.png" alt="" />
        <div className="br-bg" aria-hidden />
        <div className="wrap">
        <R className="br-head">
          <p className="eyebrow br-eye">OUR PARTNERS</p>
          <h2 className="serif">Brands We Carry</h2>
          <i className="br-bar" />
        </R>
        <div className="br-cards">{d.brands.map((b, k) => <Card key={b.name} b={b} k={k} d={d} on={k === spot} />)}</div>
        </div>
      </section>

      <section className="br-promise">
        <div className="wrap">
          {PROMISE.map(([t, s], k) => (
            <R key={t} className="br-pi" delay={k * 120}>
              <span className="br-pn">{String(k + 1).padStart(2, '0')}</span>
              <b>{t}</b><span>{s}</span>
            </R>
          ))}
        </div>
      </section>

      <section className="br-cta">
        <R className="wrap">
          <h2 className="serif">Compare Brands in Person</h2>
          <p>Visit {d.showrooms.map((s) => s.name).join(' or ')} and see every brand on display.</p>
          <div className="btns">
            <a className="btn maroon" href={'tel:' + d.tel}>Call {d.phone}</a>
            <a className="btn ghost dark" href={'https://wa.me/' + d.whatsapp}>Enquire on WhatsApp</a>
          </div>
        </R>
      </section>

      <Footer />
    </>
  );
}
