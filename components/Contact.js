
'use client';

import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

function R({ className = '', delay = 0, children }) {
  const r = useRef(null);
  const [v, setV] = useState(false);

  useEffect(() => {
    const element = r.current;
    if (!element) return;

    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          o.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    o.observe(element);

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

const Ico = {
  call: (
    <svg viewBox="0 0 24 24">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  ),

  wa: (
    <svg viewBox="0 0 24 24">
      <path d="M4 20l1.4-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z" />
      <path d="M9 9.5c.5 2 2 3.5 4 4l1-1 1.5.8" />
    </svg>
  ),

  pin: (
    <svg viewBox="0 0 24 24">
      <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
};

function Field({ label, err, children }) {
  return (
    <label className={'ct-f' + (err ? ' bad' : '')}>
      {children}
      <span>{label}</span>
      {err && <small>{err}</small>}
    </label>
  );
}

export default function Contact({ d }) {
  // WHATSAPP NUMBER
  // Include country code, for example: 919876543210
  const phone = String(d?.whatsapp || '').replace(/\D/g, '');

  const [f, setF] = useState({
    name: '',
    phone: '',
    need: '',
    branch: d.showrooms[0]?.name || '',
    message: ''
  });

  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');
  const [map, setMap] = useState(0);

  // CUSTOMER ENQUIRY WHATSAPP MESSAGE
  const msg = `Hi Unity Tiles, I'm ${f.name} (${f.phone}). Interested in: ${f.need || 'General'}. Branch: ${f.branch}. ${f.message}`;

  const quickMsg =
    'Hi Unity Tiles, I would like to make an enquiry.';

  const whatsappUrl = (message) =>
    phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : null;

  const set = (k) => (e) =>
    setF({ ...f, [k]: e.target.value });

  async function submit(e) {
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

    setState('busy');

    try {
      await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: f.name,
          phone: f.phone,
          message: `[${f.need || 'General'} | ${f.branch}] ${f.message}`
        })
      });
    } catch (error) {
      console.error('Enquiry submission error:', error);
    }

    setState('done');
  }

  const s = d.showrooms[map] || d.showrooms[0];

  const embed = s?.embed ||
    `https://www.google.com/maps?q=${encodeURIComponent(
      'Unity Tiles ' + (s?.name || '')
    )}&output=embed`;

  return (
    <>
      <Header d={d} active="Contact" />

      {/* HERO SECTION */}
      <section className="ct-hero">
        <img
          className="ct-bg"
          src="/images/about.jpg"
          alt=""
        />

        <div className="ct-hcopy">
          <p className="ct-crumb">
            <a href="/">Home</a>
            <span>/</span>
            Contact
          </p>

          <h1 className="serif">
            {['Let’s', 'Plan', 'Your', 'Space'].map((w, i) => (
              <span
                className={'ct-w' + (i > 1 ? ' gold' : '')}
                key={w}
              >
                <span style={{ animationDelay: i * 110 + 'ms' }}>
                  {w}
                </span>
                {' '}
              </span>
            ))}
          </h1>

          <p className="ct-sub">
            Call, WhatsApp or visit us. Our team is happy to help
            with your home, project or bulk requirement.
          </p>
        </div>
      </section>

      {/* QUICK CONTACT SECTION */}
      <div className="ct-quick wrap">
        {[
          [
            Ico.call,
            'Call Us',
            d.phone,
            'tel:' + d.tel
          ],
          [
            Ico.wa,
            'WhatsApp',
            'Chat with our team',
            whatsappUrl(quickMsg)
          ],
          [
            Ico.pin,
            'Visit Us',
            d.showrooms.map((x) => x.name).join(' · '),
            '#map'
          ]
        ].map(([ic, t, v, h], k) => (
          <R
            key={t}
            delay={k * 140}
            className="ct-qc"
          >
            <a
              href={h || '#'}
              target={t === 'WhatsApp' ? '_blank' : undefined}
              rel={
                t === 'WhatsApp'
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) => {
                if (t === 'WhatsApp' && !phone) {
                  e.preventDefault();
                  alert('Please check the WhatsApp number in your website data.');
                }
              }}
            >
              <span className="ct-qi">{ic}</span>
              <b>{t}</b>
              <small>{v}</small>
            </a>
          </R>
        ))}
      </div>

      {/* MAIN CONTACT SECTION */}
      <section className="wrap ct-main">

        {/* ENQUIRY FORM */}
        <R className="ct-form from-l">

          {state === 'done' ? (
            <div className="ct-done">
              <svg viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-16" />
              </svg>

              <h2 className="serif">
                Thank You, {f.name.split(' ')[0]}!
              </h2>

              <p>
                We’ve received your enquiry and will contact you
                shortly. For a faster reply, send it on WhatsApp too.
              </p>

              <a
                className="btn maroon"
                href={whatsappUrl(msg) || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!phone) {
                    e.preventDefault();
                    alert('Please check the WhatsApp number in your website data.');
                  }
                }}
              >
                Send on WhatsApp →
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="eyebrow">
                SEND AN ENQUIRY
              </p>

              <h2 className="serif">
                We’ll Get Back to You
              </h2>

              <div className="ct-row">
                <Field
                  label="Your Name"
                  err={err.name}
                >
                  <input
                    value={f.name}
                    onChange={set('name')}
                    placeholder=" "
                    aria-invalid={!!err.name}
                  />
                </Field>

                <Field
                  label="Mobile Number"
                  err={err.phone}
                >
                  <input
                    value={f.phone}
                    onChange={set('phone')}
                    placeholder=" "
                    inputMode="tel"
                    aria-invalid={!!err.phone}
                  />
                </Field>
              </div>

              <div className="ct-row">
                <Field label="Interested In">
                  <select
                    value={f.need}
                    onChange={set('need')}
                    className={f.need ? 'has' : ''}
                  >
                    <option value="" />
                    {d.range.map((r) => (
                      <option key={r.t}>{r.t}</option>
                    ))}
                    <option>Bulk / Project Requirement</option>
                    <option>Other</option>
                  </select>
                </Field>

                <Field label="Nearest Showroom">
                  <select
                    value={f.branch}
                    onChange={set('branch')}
                    className="has"
                  >
                    {d.showrooms.map((x) => (
                      <option key={x.name}>
                        {x.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Your Message">
                <textarea
                  rows="4"
                  maxLength="450"
                  value={f.message}
                  onChange={set('message')}
                  placeholder=" "
                />
              </Field>

              <button
                className="btn maroon ct-send"
                disabled={state === 'busy'}
              >
                {state === 'busy'
                  ? 'Sending…'
                  : 'Send Enquiry →'}
              </button>
            </form>
          )}
        </R>

        {/* SHOWROOM GOOGLE MAPS */}
        <R
          className="ct-map from-r"
          delay={150}
        >
          <div id="map" className="ct-tabs">
            {d.showrooms.map((x, k) => (
              <button
                key={x.name}
                className={k === map ? 'on' : ''}
                onClick={() => setMap(k)}
              >
                {Ico.pin}
                {x.name}
                <small>{x.note}</small>
              </button>
            ))}
          </div>

          <div className="ct-frame">
            <iframe
              key={map}
              src={embed}
              title={'Map: ' + (s?.name || 'Unity Tiles')}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            className="btn ghost dark"
            href={s?.map || '#map'}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions →
          </a>
        </R>
      </section>

      <Footer />
    </>
  );
}
