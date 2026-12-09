
'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

/* =========================
   IMAGE COMPONENT
========================= */
const TI=[
<svg key="t0" viewBox="0 0 24 24"><path d="M3 7l4.5 4.5L12 4l4.5 7.5L21 7l-2 12H5z"/><path d="M5 21h14"/></svg>,
<svg key="t1" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M9.5 9l2 2 3-3.5M8.5 14.5L7 22l5-3 5 3-1.5-7.5"/></svg>,
<svg key="t2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/></svg>,
<svg key="t3" viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4l3.5 3.5V16H13"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/></svg>];
const Img = ({
  src,
  alt = '',
  className = '',
  eager = false
}) => (
  <img
    src={src}
    alt={alt}
    className={'img ' + className}
    loading={eager ? 'eager' : 'lazy'}
    {...(eager ? { fetchPriority: 'high' } : {})}
    onError={(e) => {
      e.currentTarget.style.visibility = 'hidden';
    }}
  />
);

/* =========================
   SCROLL REVEAL
========================= */

function Reveal({ children, className = '', delay = 0 }) {
  const r = useRef(null);
  const [v, setV] = useState(false);

  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          o.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    o.observe(r.current);

    return () => o.disconnect();
  }, []);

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

/* =========================
   SLIDER HOOK
========================= */

function useSlider(n, ms = 5000) {
  const [i, setI] = useState(0);

  const go = useCallback(
    (d) => setI((x) => (x + d + n) % n),
    [n]
  );

  useEffect(() => {
    if (n < 2) return;

    const t = setInterval(() => go(1), ms);

    return () => clearInterval(t);
  }, [n, ms, go]);

  return [i, setI, go];
}

/* =========================
   SLIDER DOTS
========================= */

const Dots = ({ n, i, set }) => (
  <div className="dots">
    {Array.from({ length: n }, (_, k) => (
      <button
        key={k}
        aria-label={'Slide ' + (k + 1)}
        className={k === i ? 'on' : ''}
        onClick={() => set(k)}
      />
    ))}
  </div>
);

/* =========================
   IMAGE SLIDER
========================= */

function ImgSlider({ slides, alt }) {
  const [i, set, go] = useSlider(slides.length);

  return (
    <div className="islider">
      <div
        className="track"
        style={{
          transform: `translateX(-${i * 100}%)`
        }}
      >
        {slides.map((s, k) => (
          <div className="slide" key={k}>
            <Img src={s} alt={alt} />
          </div>
        ))}
      </div>

      <button
        className="arr l"
        aria-label="Previous"
        onClick={() => go(-1)}
      >
        ‹
      </button>

      <button
        className="arr r"
        aria-label="Next"
        onClick={() => go(1)}
      >
        ›
      </button>

      <Dots n={slides.length} i={i} set={set} />
    </div>
  );
}

/* =========================
   STATS ICONS
========================= */

const SI = [
  <svg key="a" viewBox="0 0 40 40">
    <rect x="5" y="8" width="30" height="27" rx="4" />
    <path d="M5 16h30M13 4v7M27 4v7" />
    <path
      d="M12 23h1M18 23h1M24 23h1M12 29h1M18 29h1M24 29h1"
      strokeLinecap="round"
      strokeWidth="2.2"
    />
  </svg>,

  <svg key="b" viewBox="0 0 40 40">
    <path d="M14 36V6a2 2 0 012-2h10a2 2 0 012 2v30M14 36H6V16a2 2 0 012-2h6M28 36h6V22a2 2 0 00-2-2h-4" />
    <path d="M19 11h4M19 17h4M19 23h4M19 29h4" />
  </svg>,

  <svg key="c" viewBox="0 0 40 40">
    <path d="M20 5l16 8-16 8-16-8z" />
    <path d="M4 20l16 8 16-8M4 27l16 8 16-8" />
  </svg>,

  <svg key="d" viewBox="0 0 40 40">
    <path d="M3 15l8-6 9 3 9-3 8 6-4 10-8 6-5-3-5 3-8-6z" />
    <path d="M14 22l4 4a2 2 0 003-3l-3-3M20 20l3-3M11 17l-3 6" />
  </svg>
];

/* =========================
   WHY CHOOSE ICONS
========================= */

const WI = [
  <svg key="a" viewBox="0 0 24 24">
    <circle cx="12" cy="9" r="5" />
    <circle cx="12" cy="9" r="1.6" />
    <path d="M9 13.2L8 21l4-2.4 4 2.4-1-7.8" />
  </svg>,

  <svg key="b" viewBox="0 0 24 24">
    <path d="M6 21V5a1 1 0 011-1h8a1 1 0 011 1v16M16 9h2a1 1 0 011 1v11M3 21h18M9 8h3M9 12h3M9 16h3" />
  </svg>,

  <svg key="c" viewBox="0 0 24 24">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14c2.5 0 4.5 1.8 4.5 4.5" />
  </svg>,

  <svg key="d" viewBox="0 0 24 24">
    <path d="M2 6h11v10H2zM13 9h4l3.5 3.5V16H13" />
    <circle cx="6.5" cy="17.5" r="2" />
    <circle cx="16.5" cy="17.5" r="2" />
  </svg>
];

/* =========================
   PRODUCT RANGE ICONS
========================= */

const RI = [
  // Wall Tiles
  <svg
    key="r0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
  </svg>,

  // Floor Tiles
  <svg
    key="r1"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
    <path d="M3 12l9 4.5 9-4.5" />
    <path d="M3 16.5L12 21l9-4.5" />
  </svg>,

  // Tile Adhesives
  <svg
    key="r2"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
  </svg>,

  // CP Fittings
  <svg
    key="r3"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
    <path d="M3 12l9 4.5 9-4.5" />
    <path d="M3 16.5L12 21l9-4.5" />
  </svg>,

  // Sanitaryware
  <svg
    key="r4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 12h18v2a5 5 0 01-5 5H8a5 5 0 01-5-5z" />
    <path d="M6 12V6.5a2.3 2.3 0 014.4-1M6.5 19L5.5 21.5M17.5 19l1 2.5" />
  </svg>
];

/* =========================
   PIN ICON
========================= */

const Pin = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

/* =========================
   SMALL ICON
========================= */

const Ico = ({ n }) => (
  <span className="ico" aria-hidden>
    {['▦', '▤', '◫', '✦', '◈'][n % 5]}
  </span>
);

/* =========================
   FOOTER LOGO
========================= */

function FooterLogo() {
  const [fb, setFb] = useState(false);

  return (
    <a
      href="#home"
      className="logo light"
      aria-label="Unity Tiles home"
    >
      <img
        className={'flogo' + (fb ? ' inv' : '')}
        src={fb ? '/images/logo.png' : '/images/logo-light.png'}
        alt="Unity Tiles"
        onError={() => setFb(true)}
      />
    </a>
  );
}

/* =========================
   WHATSAPP ENQUIRY
========================= */

function Enquiry({ d, close }) {
  const [f, setF] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);

  async function sub(e) {
    e.preventDefault();

    const x = {};

    if (f.name.trim().length < 2) {
      x.name = 'Enter your full name';
    }

    if (!/^(\+91)?[6-9]\d{9}$/.test(f.phone.replace(/\s/g, ''))) {
      x.phone = 'Enter a valid 10-digit mobile number';
    }

    setErr(x);

    if (Object.keys(x).length) return;

    setBusy(true);

    try {
      const r = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(f)
      });

      if (!r.ok) throw 0;
    } catch {}

    window.open(
      `https://wa.me/${d.whatsapp}?text=${encodeURIComponent(
        `Hi Unity Tiles, I'm ${f.name} (${f.phone}). ${f.message}`
      )}`,
      '_blank'
    );

    setBusy(false);
    close();
  }

  return (
    <div className="modal" onClick={close}>
      <form
        className="mbox"
        onClick={(e) => e.stopPropagation()}
        onSubmit={sub}
        noValidate
      >
        <h3>WhatsApp Enquiry</h3>

        <label>
          Name
          <input
            value={f.name}
            onChange={(e) =>
              setF({ ...f, name: e.target.value })
            }
            aria-invalid={!!err.name}
          />
          {err.name && <small>{err.name}</small>}
        </label>

        <label>
          Mobile number
          <input
            inputMode="tel"
            value={f.phone}
            onChange={(e) =>
              setF({ ...f, phone: e.target.value })
            }
            aria-invalid={!!err.phone}
          />
          {err.phone && <small>{err.phone}</small>}
        </label>

        <label>
          Requirement
          <textarea
            rows="3"
            maxLength="500"
            value={f.message}
            onChange={(e) =>
              setF({ ...f, message: e.target.value })
            }
          />
        </label>

        <div className="row">
          <button
            type="button"
            className="btn ghost dark"
            onClick={close}
          >
            Cancel
          </button>

          <button className="btn maroon" disabled={busy}>
            Send on WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================
   MOROCCAN STAR DESIGN
========================= */

const Star = () => (
  <svg viewBox="0 0 100 100" aria-hidden>
    <g fill="#7a1420">
      <rect x="14" y="14" width="72" height="72" />
      <rect
        x="14"
        y="14"
        width="72"
        height="72"
        transform="rotate(45 50 50)"
      />
    </g>

    <g
      fill="none"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinejoin="round"
    >
      <rect x="27" y="27" width="46" height="46" />
      <rect
        x="27"
        y="27"
        width="46"
        height="46"
        transform="rotate(45 50 50)"
      />
    </g>

    <g fill="#fff">
      <rect x="40" y="40" width="20" height="20" rx="1" />
      <rect
        x="40"
        y="40"
        width="20"
        height="20"
        rx="1"
        transform="rotate(45 50 50)"
      />
    </g>

    <g fill="#7a1420">
      <rect x="45" y="45" width="10" height="10" />
      <rect
        x="45"
        y="45"
        width="10"
        height="10"
        transform="rotate(45 50 50)"
      />
    </g>

    <circle cx="50" cy="50" r="2" fill="#fff" />
  </svg>
);

/* =========================
   NATURAL STONE DESIGN
========================= */

const Stones = () => (
  <svg
    viewBox="0 0 100 100"
    aria-hidden
    className="stones"
  >
    <rect
      className="l1"
      x="30"
      y="6"
      width="62"
      height="62"
      rx="7"
      fill="none"
      stroke="#7a1420"
      strokeWidth="5"
    />

    <rect
      className="l2"
      x="21"
      y="15"
      width="62"
      height="62"
      rx="7"
      fill="#fff"
      stroke="#7a1420"
      strokeWidth="5"
    />

    <g className="l3">
      <rect
        x="10"
        y="26"
        width="62"
        height="62"
        rx="7"
        fill="#7a1420"
      />

      <g
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 34c4 8 2 14 8 20s2 12 6 20" />
        <path d="M30 54c8-2 14 2 18-4M36 74c6-2 10 0 16-6M22 48c-4 4-6 8-6 14M44 38c4 4 10 4 12 10M52 62c4-2 8 0 10 6" />
      </g>
    </g>
  </svg>
);

/* =========================
   COLLECTION COMPONENT
========================= */

function Collection({ c, flip }) {
  return (
    <section className={'coll ' + (flip ? 'flip' : '')}>
      <Reveal className="ctext">
        <div className="chead">
          <span className="star">
            {flip ? <Stones /> : <Star />}
          </span>

          <h3 className="serif">{c.title}</h3>
        </div>

        <p>{c.text}</p>

        <div className="sw">
          {c.swatches.map((s, k) => (
            <Img key={k} src={s} alt="" />
          ))}
        </div>

        <a href="#contact" className="btn maroon">
          {c.button} →
        </a>
      </Reveal>

      <Reveal className="cmedia" delay={150}>
        <ImgSlider slides={c.slides} alt={c.title} />
      </Reveal>
    </section>
  );
}

/* =========================
   MAIN HOME COMPONENT
========================= */

export default function Home({ d }) {
  const [hi, setHi] = useSlider(d.hero.length, 5500);
  const [bi, setBi, bgo] = useSlider(d.brands.length, 2500);

  const tn = d.testimonials.length;

  const [tp, setTp] = useState(0);
  const [tna, setTna] = useState(false);

  useEffect(() => {
    if (tn < 2) return;

    const t = setInterval(() => setTp((p) => p + 1), 6000);

    return () => clearInterval(t);
  }, [tn]);

  useEffect(() => {
    if (tp < tn) return;

    const a = setTimeout(() => {
      setTna(true);
      setTp(0);

      setTimeout(() => setTna(false), 60);
    }, 800);

    return () => clearTimeout(a);
  }, [tp, tn]);

  const [faq, setFaq] = useState(0);
  const [menu, setMenu] = useState(false);
  const [enq, setEnq] = useState(false);

  const nav = [
    ['Home', '#home'],
    ['About Us', '#about'],
    ['Products', '#range'],
    ['Brands', '#brands'],
    ['Projects', '#projects'],
    ['Gallery', '#projects'],
    ['Contact', '#contact']
  ];

  return (
    <>
      {/* HEADER */}

      <header className="hdr">
        <a
          href="#home"
          className="logo"
          aria-label="Unity Tiles home"
        >
          <Img
            src="/images/logo.png"
            alt="Unity Tiles"
            className="logoimg"
          />
        </a>

        <nav className={menu ? 'open' : ''}>
          {nav.map(([n, h]) => (
            <a
              key={n}
              href={h}
              onClick={() => setMenu(false)}
            >
              {n}
            </a>
          ))}
        </nav>

        <div className="hr">
          <a className="phone" href={'tel:' + d.tel}>
            {d.phone}
          </a>

          <a
            className="wa"
            aria-label="WhatsApp"
            href={'https://wa.me/' + d.whatsapp}
          >
            ✆
          </a>

          <button
            className="burger"
            aria-label="Menu"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* HERO SLIDER */}

      <section id="home" className="hero">
        <div className="hbg">
          {d.hero.map((s, k) => (
            <Img
              key={k}
              src={s.image}
              alt={k === 0 ? 'Unity Tiles showroom' : ''}
              eager={k === 0}
              className={k === hi ? 'on' : ''}
            />
          ))}
        </div>

              <div className="hcopy">
  <p className="tiny">
    TILES | ADHESIVES | CP FITTINGS | SANITARYWARE
  </p>

  <h1 className="serif">
    <span>Complete Tile &</span>
    <span className="heading-second">Bathroom Solutions</span>
  </h1>

  <p className="sub">
    From one of Kodakara’s largest
    <br />
    display showrooms.
  </p>

  <div className="btns">
    <a className="btn maroon" href="#contact">
      Visit Our Showroom
    </a>

    <a className="btn ghost" href={'https://wa.me/' + d.whatsapp}>
      Enquire on WhatsApp
    </a>
  </div>

  <div className="locs">
    <span><Pin /> Kodakara, Thrissur</span>
    <span><Pin /> Erimayur, Palakkad</span>
  </div>
</div>

        <Dots n={d.hero.length} i={hi} set={setHi} />
      </section>

      {/* STATS */}

      <div className="stats">
        {d.stats.map((s, k) => (
          <Reveal
            key={k}
            delay={k * 100}
            className="stat"
          >
            <span className="si">{SI[k]}</span>

            <div>
              <b>{s.t}</b>
              <span>{s.s}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* PRODUCT RANGE */}

<section id="range" className="wrap">
  <Reveal className="rhead">
    <div>
      <p className="eyebrow">EXPLORE OUR RANGE</p>

      <h2 className="serif">
        Everything for Your Space
      </h2>

      <i className="bar" />
    </div>

    <p>
      A complete range of tiles, installation materials,
      fittings and sanitaryware to build beautiful and
      long lasting spaces.
    </p>
  </Reveal>

  <div className="cards">
    {d.range.map((c, k) => (
      <Reveal key={k} delay={k * 90}>
        <a href="#contact" className="card">
          <Img src={c.image} alt={c.t} />

          <div className="cb">
            <div className="ct">
              <span className="range-icon">
                {RI[k % RI.length]}
              </span>

              <h4>{c.t}</h4>
            </div>

            <span>{c.s}</span>

            <em>→</em>
          </div>
        </a>
      </Reveal>
    ))}
  </div>
</section>

      {/* EXCLUSIVE COLLECTIONS */}

      <section className="excl">
        <Reveal className="center">
          <p className="eyebrow">EXCLUSIVE COLLECTIONS</p>

          <h2 className="serif">
            Discover Our Exclusive Tile Collections
          </h2>

          <p className="lead">
            Handpicked Tile Designs That Bring Distinctive
            Character, Texture And Elegance To Modern Homes
            And Commercial Spaces.
          </p>
        </Reveal>

        <Collection c={d.moroccan} />
      </section>

      {/* TRUST */}

   <div className="trust">
  {d.trust.map((t, k) => (
    <Reveal key={k} delay={k * 100} className="ti">
      <span className="tic">{TI[k % 4]}</span>
      <div>
        <b>{t.t}</b>
        <span>{t.s}</span>
      </div>
    </Reveal>
  ))}
</div>

      {/* NATURAL STONE COLLECTION */}

      <section className="excl stone">
        <Collection c={d.stone} flip />
      </section>

      {/* ABOUT */}

      <section id="about" className="about">
        <Reveal className="aimg from-l">
          <Img
            src={d.about.image}
            alt="Unity Tiles showroom"
          />
        </Reveal>

        <Reveal className="atext" delay={150}>
          <p className="eyebrow">ABOUT UNITY TILES</p>

          <h2 className="serif">
            A Trusted Name in
            <br />
            Tiles, Bathrooms & More
          </h2>

          <p>{d.about.text}</p>

          <a href="#about" className="btn maroon sm">
            Know More About Us
            <span aria-hidden>→</span>
          </a>
        </Reveal>

        <Reveal className="aimg2 from-r" delay={250}>
          <Img
            src={d.about.image2 || '/images/Quality2.png'}
            alt=""
          />
        </Reveal>
      </section>

      {/* TOP BRANDS SLIDER */}

      <section id="brands" className="brands">
        <div className="bt serif">
          Top Brands
          <br />
          Under One Roof
          <i className="bar" />
        </div>

        <button
          aria-label="Previous"
          className="barr"
          onClick={() => bgo(-1)}
        >
          ‹
        </button>

        <div className="bview">
          <div
            className="btrack"
            style={{
              transform: `translateX(-${bi * 14.2857}%)`
            }}
          >
            {[...d.brands, ...d.brands].map((b, k) => (
              <div className="brand" key={k}>
                <Img src={b.logo} alt={b.name} />
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label="Next"
          className="barr"
          onClick={() => bgo(1)}
        >
          ›
        </button>
      </section>

      {/* WHY CHOOSE UNITY TILES */}

      <section className="why">
        <Reveal className="wh">
          <h2 className="serif">
            Why Choose
            <br />
            Unity Tiles?
          </h2>

          <i className="bar" />
        </Reveal>

        {d.why.map((w, k) => (
          <Reveal
            key={k}
            delay={k * 120}
            className="wi"
          >
            <span className="wc">
              {WI[k % WI.length]}
            </span>

            <div>
              <b>{w.t}</b>
              <span>{w.s}</span>
            </div>
          </Reveal>
        ))}
      </section>

      {/* SHOWROOMS AND CUSTOMER VOICES */}

      <section id="contact" className="voices">
        <Reveal className="rooms from-l">
          <h2 className="serif">Our Showrooms</h2>

          <div className="rr">
            {d.showrooms.map((s, k) => (
              <div key={k}>
                <b>
                  <Pin /> {s.name}
                </b>

                <span>{s.note}</span>

                <a
                  href={s.map}
                  target="_blank"
                  rel="noreferrer"
                >
                  [Show on Map]
                  <i aria-hidden>→</i>
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="tv from-r" delay={150}>
          <h3 className="serif">Customer Voices</h3>

          <div className="tview">
            <div
              className={'ttrack' + (tna ? ' noanim' : '')}
              style={{ '--i': tp }}
            >
              {[...d.testimonials, ...d.testimonials].map(
                (t, k) => (
                  <figure key={k}>
                    <div className="tcard">
                      <blockquote>
                        “{t.q}”
                      </blockquote>

                      <div className="stars">
                        ★★★★★
                      </div>

                      <figcaption>{t.by}</figcaption>
                    </div>
                  </figure>
                )
              )}
            </div>
          </div>

          {tn > 1 && (
            <>
              <button
                className="tarr tl"
                aria-label="Previous review"
                style={{
                  opacity: tp > 0 ? 1 : 0,
                  pointerEvents: tp > 0 ? 'auto' : 'none'
                }}
                onClick={() =>
                  setTp((p) => Math.max(p - 1, 0))
                }
              >
                ‹
              </button>

              <button
                className="tarr tr"
                aria-label="Next review"
                onClick={() => setTp((p) => p + 1)}
              >
                ›
              </button>
            </>
          )}
        </Reveal>
      </section>

      {/* PROJECTS */}

      <section id="projects" className="proj">
        <Reveal className="pbgw from-l">
          <Img
            src={d.projects.bg}
            alt=""
            className="pbg"
          />
        </Reveal>

        <Reveal className="ptext" delay={200}>
          <p className="eyebrow">GET INSPIRED</p>

          <h3 className="serif">
            Project Ideas &
            <br />
            Tile Inspirations
          </h3>

          <p>
            Explore real spaces, tile combinations and
            bathroom ideas for your next project.
          </p>
        </Reveal>

        <div className="pimgs">
          {d.projects.images.map((s, k) => (
            <Reveal
              key={k}
              delay={300 + k * 150}
              className="pi from-r"
            >
              <Img src={s} alt="Project" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ AND CTA */}

      <section className="faqcta">
        <Reveal className="faq">
          <h3 className="serif">
            Frequently Asked Questions
          </h3>

          {d.faqs.map((f, k) => (
            <div
              key={k}
              className={'fq ' + (faq === k ? 'open' : '')}
            >
              <button
                aria-expanded={faq === k}
                onClick={() =>
                  setFaq(faq === k ? -1 : k)
                }
              >
                {f.q}
                <span>+</span>
              </button>

              <div className="fa">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="cta">
          <h2 className="serif">
            Let’s Plan Your Space
          </h2>

          <p>
            Visit our showroom or get expert guidance for
            your home, project or bulk requirement.
          </p>

          <div className="btns">
            <a
              className="btn maroon sm"
              href={'tel:' + d.tel}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
              Call Now
            </a>

            <button
              className="btn ghost sm"
              onClick={() => setEnq(true)}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M4 20l1.4-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z" />
              </svg>
              WhatsApp Enquiry
            </button>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}

      <footer className="ftr">
        <div className="fr">
          <FooterLogo />

          <nav>
            {nav.map(([n, h]) => (
              <a key={n} href={h}>
                {n}
              </a>
            ))}
          </nav>

          <div className="soc">
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <p className="credit">
          © {new Date().getFullYear()} Unity Tiles.
          All rights reserved. | Designed by{' '}
          <a
            href="https://webdesignthrissur.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            WebZIGN Solutions
          </a>
        </p>
      </footer>

      {/* ENQUIRY MODAL */}

      {enq && (
        <Enquiry
          d={d}
          close={() => setEnq(false)}
        />
      )}
    </>
  );
}
