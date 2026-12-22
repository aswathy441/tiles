'use client';
import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, delay = 0 }) {
  const r = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { threshold: 0.15 });
    o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return <div ref={r} className={'bl-reveal' + (on ? ' in' : '')} style={{ transitionDelay: delay + 'ms' }}>{children}</div>;
}
