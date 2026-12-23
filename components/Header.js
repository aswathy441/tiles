
'use client';

import { useState } from 'react';
import FloatingContact from './FloatingContact';

/* ===== MENU LINKS ===== */
export const NAV = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Products', '/products'],
  ['Brands', '/brands'],
  ['Projects', '/projects'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact']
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
          {NAV.slice(0, 2).map(([n, h]) => (
            <a
              key={n}
              href={h}
              className={n === active ? 'act' : ''}
              onClick={() => setMenu(false)}
            >
              {n}
            </a>
          ))}

          {/* BRANCHES DROPDOWN */}
          <div className="dd">
            <span className="dd-label" tabIndex={0}>
              Branches
              <span className="caret" aria-hidden="true">▾</span>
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

          {NAV.slice(2).map(([n, h]) => (
            <a
              key={n}
              href={h}
              className={n === active ? 'act' : ''}
              onClick={() => setMenu(false)}
            >
              {n}
            </a>
          ))}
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

      <FloatingContact d={d} />
    </>
  );
}
