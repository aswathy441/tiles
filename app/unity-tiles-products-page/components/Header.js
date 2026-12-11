'use client';
import { useState } from 'react';

/* ===== MENU LINKS — edit here, used by the header and footer on every page ===== */
export const NAV = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Products', '/products'],
  ['Brands', '/#brands'],
  ['Projects', '/#projects'],
  ['Gallery', '/#projects'],
  ['Contact', '/#contact']
];

export default function Header({ d, active }) {
  const [menu, setMenu] = useState(false);
  return (
    <header className="hdr">
      <a href="/" className="logo" aria-label="Unity Tiles home">
        <img src="/images/logo.png" alt="Unity Tiles" className="img logoimg" />
      </a>
      <nav className={menu ? 'open' : ''}>
        {NAV.map(([n, h]) => (
          <a key={n} href={h} className={n === active ? 'act' : ''} onClick={() => setMenu(false)}>{n}</a>
        ))}
      </nav>
      <div className="hr">
        <a className="phone" href={'tel:' + d.tel}>{d.phone}</a>
        <a className="wa" aria-label="WhatsApp" href={'https://wa.me/' + d.whatsapp}>✆</a>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
      </div>
    </header>
  );
}
