
'use client';

import { useState } from 'react';
import { NAV } from './Header';

export default function Footer() {
  const [fb, setFb] = useState(false);

  return (
    <footer className="ftr">
      <div className="fr">
        <a href="/" className="logo light" aria-label="Unity Tiles home">
          <img
            className={'flogo' + (fb ? ' inv' : '')}
            src={fb ? '/images/logo.png' : '/images/logo-light.png'}
            alt="Unity Tiles"
            onError={() => setFb(true)}
          />
        </a>

        <nav>
          {NAV.map(([n, h]) => (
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
        © {new Date().getFullYear()} Unity Tiles. All rights reserved. | Designed by{' '}
        <a
          href="https://webdesignthrissur.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          WebZIGN Solutions
        </a>
      </p>
    </footer>
  );
}
