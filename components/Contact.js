
'use client';

import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const SLUGS = ['kodakara', 'erimayur'];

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

export default function Contact({ d, branch }) {
  const single = branch !== undefined;
  const initialBranch = branch ?? 0;

  const [map, setMap] = useState(initialBranch);

  const phone = String(d?.whatsapp || '').replace(/\D/g, '');

  const [f, setF] = useState({
    name: '',
    phone: '',
    need: '',
    branch: d?.showrooms?.[initialBranch]?.name || '',
    message: ''
  });

  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');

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
      const response = await fetch('/api/enquiry', {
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

      if (!response.ok) {
        throw new Error('Enquiry submission failed');
      }

      setState('done');
    } catch (error) {
      console.error('Enquiry submission error:', error);
      setState('idle');
      alert('Unable to submit your enquiry. Please try again or contact us on WhatsApp.');
    }
  }

  const s = d?.showrooms?.[single ? branch : map] || d?.showrooms?.[0];
  const [city, district] = (s?.name || '').split(', ');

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
            {single
              ? `${city || 'Unity Tiles'} Showroom`
              : 'Visit Our Showrooms'}
          </h1>

          <p className="ct-sub">
            {single
              ? `Unity Tiles, ${city || ''}${district ? ', ' + district : ''}. Call, WhatsApp or drop in to see the range.`
              : 'Two display showrooms, in Thrissur and Palakkad. Choose the one nearest to you.'}
          </p>

          {single && (
            <div className="ct-acts">
              <a href={'tel:' + d.tel}>
                {Ico.call}
                {d.phone}
              </a>

              <a
                href={whatsappUrl(`Hi Unity Tiles, I have an enquiry for the ${city} showroom.`) || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {Ico.wa}
                WhatsApp
              </a>

              <a
                href={s?.map || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {Ico.pin}
                Get Directions
              </a>
            </div>
          )}
        </div>
      </section>

      {/* SHOWROOM CARDS - MAIN CONTACT PAGE */}
      {!single && (
        <div className="wrap ct-shops">
          {d.showrooms.slice(0, 2).map((x, k) => (
            <a
              key={x.name}
              href={'/contact/' + SLUGS[k]}
              className={'ct-shop s' + k}
            >
              <h2 className="serif">
                {x.name.split(', ')[0]}
              </h2>

              <p>
                {x.name.split(', ')[1]}
                <br />
                {x.note}
              </p>

              <span>View showroom</span>
            </a>
          ))}
        </div>
      )}

      {/* QUICK CONTACT - MAIN CONTACT PAGE */}
      {!single && (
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
      )}

      {/* MAIN CONTACT SECTION */}
      <section className={'wrap ct-main' + (single ? '' : ' one')}>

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
                      <option key={r.t}>
                        {r.t}
                      </option>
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

        {/* SHOWROOM MAP */}
        <R className="ct-map from-r" delay={150}>

          {!single && (
            <div id="map" className="ct-tabs">
              {d.showrooms.map((x, k) => (
                <button
                  type="button"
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
          )}

          <div className="ct-frame">
            <iframe
              key={single ? branch : map}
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

          {single && (
            <a
              className="ct-other"
              href={'/contact/' + SLUGS[1 - branch]}
            >
              See our {d.showrooms[1 - branch]?.name} showroom
            </a>
          )}
        </R>

      </section>

      <Footer />
    </>
  );
}
