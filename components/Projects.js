'use client';
import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

/* Projects come from "projectList" in data/site.json */

function useInView(th = 0.15) {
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

function Modal({ p, d, close }) {
  const imgs = p.images?.length ? p.images : [p.image];
  const [i, setI] = useState(0);
  const go = (n) => setI((x) => (x + n + imgs.length) % imgs.length);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  });
  const wa = `https://wa.me/${d.whatsapp}?text=${encodeURIComponent('Hi Unity Tiles, I saw the project "' + p.title + '" and would like a similar look.')}`;
  return (
    <div className="pj-modal" onClick={close}>
      <div className="pj-mbox" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <button className="pj-x" aria-label="Close" onClick={close}>×</button>
        <div className="pj-mslide">
          <img key={i} src={imgs[i]} alt={p.title} className="img" />
          {imgs.length > 1 && <>
            <button className="pj-arr l" aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
            <button className="pj-arr r" aria-label="Next photo" onClick={() => go(1)}>›</button>
            <span className="pj-cnt">{i + 1} / {imgs.length}</span>
          </>}
        </div>
        <div className="pj-mtext">
          <p className="eyebrow">{p.type?.toUpperCase()}</p>
          <h3 className="serif">{p.title}</h3>
          <p className="pj-loc">📍 {p.location}</p>
          {p.text && <p>{p.text}</p>}
          {p.products?.length > 0 && <div className="pj-tags">{p.products.map((t) => <span key={t}>{t}</span>)}</div>}
          <a className="btn maroon" href={wa}>Get This Look →</a>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ d }) {
  const list = d.projectList || [];
  const cats = ['All', ...new Set(list.map((p) => p.type))];
  const [f, setF] = useState('All');
  const [sel, setSel] = useState(null);
  const shown = list.filter((p) => f === 'All' || p.type === f);
  return (
    <>
      <Header d={d} active="Projects" />
      <section className="pj-hero">
        <video className="pj-vid" src="/images/bathroom-design.mp4" poster="/images/bath.jpg" autoPlay muted loop playsInline />
        <div className="pj-hcopy">
          <p className="pj-crumb"><a href="/">Home</a> <span>/</span> Projects</p>
                    <h1 className="serif">
            {['Projects', 'and', 'Tile', 'Ideas'].map((w, i) => (
              <span className={'pj-w' + (i > 1 ? ' gold' : '')} key={w}>
                <span style={{ animationDelay: i * 110 + 'ms' }}>{w}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="pj-sub">Real homes and spaces finished with tiles, fittings and sanitaryware from Unity Tiles.</p>
        </div>
      </section>

      <section className="wrap pj-sec">
        <div className="pj-filters">
          {cats.map((c) => <button key={c} className={f === c ? 'on' : ''} onClick={() => setF(c)}>{c}</button>)}
        </div>
        <div className="pj-grid" key={f}>
          {shown.map((p, k) => (
            <R key={p.title} className={'pj-cell' + (k % 5 === 0 ? ' big' : '')} delay={(k % 3) * 120}>
              <button className="pj-card" onClick={() => setSel(p)}>
                <img src={p.image} alt={p.title} loading="lazy" className="img" />
                <span className="pj-ov">
                  <em>{p.type}</em>
                  <b className="serif">{p.title}</b>
                  <small>📍 {p.location}</small>
                  <i>View Project →</i>
                </span>
              </button>
            </R>
          ))}
        </div>
      </section>

      <section className="pj-cta">
        <R className="wrap">
          <h2 className="serif">Planning Your Own Project?</h2>
          <p>Visit our showroom or talk to our team for expert guidance.</p>
          <div className="btns">
            <a className="btn maroon" href={'tel:' + d.tel}>Call {d.phone}</a>
            <a className="btn ghost" href={'https://wa.me/' + d.whatsapp}>Enquire on WhatsApp</a>
          </div>
        </R>
      </section>
      <Footer />
      {sel && <Modal p={sel} d={d} close={() => setSel(null)} />}
    </>
  );
}
