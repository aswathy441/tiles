'use client';
import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

/* Photos and videos come from "gallery" in data/site.json */
const isVid = (s) => /\.(mp4|webm)$/i.test(s);

function Item({ g, k, open }) {
  const r = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return (
    <button ref={r} className={'gl-item' + (v ? ' in' : '')} style={{ transitionDelay: (k % 6) * 80 + 'ms' }} onClick={open}>
      {isVid(g.src) ? <video src={g.src} muted loop autoPlay playsInline className="img" /> : <img src={g.src} alt={g.caption || g.cat} loading="lazy" className="img" />}
      <span className="gl-ov"><em>{g.cat}</em>{g.caption && <b>{g.caption}</b>}<i aria-hidden>{isVid(g.src) ? '▶' : '⤢'}</i></span>
    </button>
  );
}

function Lightbox({ list, i, setI, close }) {
  const go = (n) => setI((x) => (x + n + list.length) % list.length);
  const t = useRef(0);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  });
  const g = list[i];
  return (
    <div className="gl-lb" onClick={close} onTouchStart={(e) => (t.current = e.touches[0].clientX)} onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - t.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <button className="gl-x" aria-label="Close" onClick={close}>×</button>
      <span className="gl-cnt">{i + 1} / {list.length}</span>
      <button className="gl-arr l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
      <figure key={i} className="gl-fig" onClick={(e) => e.stopPropagation()}>
        {isVid(g.src) ? <video src={g.src} controls autoPlay playsInline /> : <img src={g.src} alt={g.caption || g.cat} />}
        <figcaption><em>{g.cat}</em>{g.caption}</figcaption>
      </figure>
      <button className="gl-arr r" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
    </div>
  );
}

export default function Gallery({ d }) {
  const all = d.gallery || [];
  const cats = ['All', ...new Set(all.map((g) => g.cat))];
  const [f, setF] = useState('All');
  const [lb, setLb] = useState(null);
  const list = all.filter((g) => f === 'All' || g.cat === f);
  return (
    <>
      <Header d={d} active="Gallery" />
      <section className="gl-hero">
        <div className="gl-strip" aria-hidden>
          {[0, 1, 2].map((c) => (
            <div key={c} className={'gl-col c' + c}>{[...all, ...all].filter((g) => !isVid(g.src)).slice(c * 3, c * 3 + 8).map((g, k) => <img key={k} src={g.src} alt="" className="img" />)}</div>
          ))}
        </div>
        <div className="gl-hcopy">
          <p className="gl-crumb"><a href="/">Home</a> <span>/</span> Gallery</p>
                    <h1 className="serif">
            {['Tile', 'Design', 'Gallery'].map((w, i) => (
              <span className={'gl-w' + (i === 2 ? ' gold' : '')} key={w}>
                <span style={{ animationDelay: i * 140 + 'ms' }}>{w}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="gl-sub">A closer look at our showroom, collections and finished spaces.</p>
        </div>
      </section>

      <section className="wrap gl-sec">
        <div className="gl-filters">
          {cats.map((c) => <button key={c} className={f === c ? 'on' : ''} onClick={() => setF(c)}>{c}<sup>{c === 'All' ? all.length : all.filter((g) => g.cat === c).length}</sup></button>)}
        </div>
        <div className="gl-grid" key={f}>
          {list.map((g, k) => <Item key={g.src + k} g={g} k={k} open={() => setLb(k)} />)}
        </div>
      </section>
      <Footer />
      {lb !== null && <Lightbox list={list} i={lb} setI={setLb} close={() => setLb(null)} />}
    </>
  );
}
