
'use client';

import { useState } from 'react';
import FloatingContact from './FloatingContact';

/* MENU LINKS */
export const NAV = [
  ['Home', '/', 'Home'],
  ['About', '/about', 'About Us'],
  ['Branches'],
  ['Products', '/products', 'Products'],
  ['Brands', '/brands', 'Brands'],
  ['Projects', '/projects', 'Projects'],
  ['Contact us', '/contact', 'Contact']
];

export default function Header({ d, active }) {
  const [menu, setMenu] = useState(false);

  return (
    <>
      <header className="hdr">
        <a href="/" className="logo" aria-label="Unity Tiles home">
          <img
            src="/images/logo.png"
            alt="Unity Tiles"
            className="img logoimg"
          />
        </a>

        <nav className={menu ? 'open' : ''}>
          {NAV.map(([n, h, a]) =>
            h ? (
              <a
                key={n}
                href={h}
                className={a === active ? 'act' : ''}
                onClick={() => setMenu(false)}
              >
                {n}
              </a>
            ) : (
              <div className="dd" key={n}>
                <span className="dd-label" tabIndex={0}>
                  Branches
                  <span className="caret" aria-hidden="true">
                    ▾
                  </span>
                </span>

                <div className="dd-menu">
                  <a
                    href="/locations/thrissur"
                    onClick={() => setMenu(false)}
                  >
                    Kodakara
                    <small>Thrissur</small>
                  </a>

                  <a
                    href="/locations/palakkad"
                    onClick={() => setMenu(false)}
                  >
                    Erimayur
                    <small>Palakkad</small>
                  </a>
                </div>
              </div>
            )
          )}
        </nav>

        <div className="hr">
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* Floating WhatsApp + Call buttons */}
      <FloatingContact />
    </>
  );
}
