'use client';
import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

/* Edit these texts freely */
const MISSION = 'To make beautiful, durable spaces easy to create — by bringing the best tiles, fittings and sanitaryware under one roof, with honest guidance and fair prices for every homeowner, builder and contractor.';
const VISION = 'To be Kerala’s most trusted destination for tiles and complete bathroom solutions, known for design leadership, quality and service that customers recommend for generations.';
const VALUES = ['Quality First', 'Honest Advice', 'Design Led', 'Customer Care'];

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

function R({ as: T = 'div', className = '', delay = 0, children }) {
  const [r, v] = useInView();
  return <T ref={r} className={`rv ${v ? 'in' : ''} ${className}`} style={{ transitionDelay: delay + 'ms' }}>{children}</T>;
}

function Count({ to, suffix = '' }) {
  const [r, v] = useInView(0.5);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!v) return;
    let f, s;
    const step = (t) => { s ??= t; const p = Math.min((t - s) / 1400, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) f = requestAnimationFrame(step); };
    f = requestAnimationFrame(step);
    return () => cancelAnimationFrame(f);
  }, [v, to]);
  return <b ref={r}>{n}{suffix}</b>;
}

const Words = ({ text, base = 0 }) => text.split(' ').map((w, i) => (
  <span className="ab-w" key={i}><span style={{ animationDelay: base + i * 90 + 'ms' }}>{w}</span></span>
));

const IcoMission = <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" /><circle cx="24" cy="24" r="11" /><circle cx="24" cy="24" r="4" /><path d="M24 24L40 8M34 8h6v6" /></svg>;
const IcoVision = <svg viewBox="0 0 48 48"><path d="M3 24s8-14 21-14 21 14 21 14-8 14-21 14S3 24 3 24z" /><circle cx="24" cy="24" r="7" /><circle cx="24" cy="24" r="2" /></svg>;

export default function About({ d }) {
  const years = new Date().getFullYear() - 2009;
  return (
    <>
      <Header d={d} active="About Us" />

      <section className="ab-hero">
        <img className="img ab-kb" src="/images/about.jpg" alt="" />
        <div className="ab-hcopy">
          <p className="ab-crumb"><a href="/">Home</a> <span>/</span> About Us</p>
          <h1 className="serif"><Words text="Crafting Spaces" /><br /><em><Words text="Since 2009" base={250} /></em></h1>
          <p className="ab-sub">Tiles · Adhesives · CP Fittings · Sanitaryware</p>
        </div>
        <div className="ab-tiles" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ animationDelay: i * 120 + 'ms' }} />)}</div>
      </section>

      <section className="ab-intro wrap">
        <R className="ab-media from-l">
          <img className="img" src={d.about.image || '/images/Quality3.png'} alt="Unity Tiles showroom" />
          <div className="ab-badge"><b>{years}+</b><span>Years of Trust</span></div>
        </R>
        <R className="ab-text from-r" delay={150}>
          <p className="eyebrow">ABOUT UNITY TILES</p>
          <h2 className="serif">A Trusted Name in Tiles, Bathrooms &amp; More</h2>
          <span className="ab-bar" />
          <p>{d.about.text}</p>
          <p>Walk through our large display showroom to see finishes, sizes and layouts in real settings, and let our team match the right products to your budget and style.</p>
          <div className="ab-nums">
            <div><Count to={years} suffix="+" /><span>Years</span></div>
            <div><Count to={d.showrooms.length} /><span>Showrooms</span></div>
            <div><Count to={d.brands.length} suffix="+" /><span>Top Brands</span></div>
          </div>
        </R>
      </section>

      <section className="ab-mv">
        <div className="wrap">
          <R className="ab-head"><p className="eyebrow">WHAT DRIVES US</p><h2 className="serif">Our Mission &amp; Vision</h2></R>
          <div className="ab-cards">
            {[['Our Mission', MISSION, IcoMission], ['Our Vision', VISION, IcoVision]].map(([t, s, ic], k) => (
              <R key={t} className="ab-card" delay={k * 200}>
                <span className="ab-num">0{k + 1}</span>
                <span className="ab-ic">{ic}</span>
                <h3 className="serif">{t}</h3>
                <p>{s}</p>
              </R>
            ))}
          </div>
          <div className="ab-vals">
            {VALUES.map((v, k) => <R key={v} delay={k * 100} className="ab-val"><span>◆</span>{v}</R>)}
          </div>
        </div>
      </section>

      <section className="ab-cta">
        <R className="wrap">
          <h2 className="serif">Visit Our Showroom</h2>
          <p>{d.showrooms.map((s) => s.name).join('  •  ')}</p>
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
