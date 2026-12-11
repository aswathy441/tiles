'use client';
import { useEffect } from 'react';

/* Your Vimeo scroll script, running inside Next.js.
   (A <script> tag pasted into a React page does not run, so the same code runs here instead.) */

// Use the full URL (include ?h=xxxx for unlisted videos)
const VIMEO_URL = 'https://vimeo.com/149872273';

function initVimeoScroll() {
  const container = document.getElementById('vimeo-scroll-container');
  const mount = document.getElementById('vimeo-scroll-player');
  if (!container || !mount || container.dataset.init) return () => {};
  container.dataset.init = 'true';

  let duration = 0, ready = false, ticking = false;
  let lastTarget = -1, seeking = false, pending = null;
  const isMobile = window.matchMedia('(max-width: 760px)').matches;

  const player = new window.Vimeo.Player(mount, {
    url: VIMEO_URL,
    autoplay: false,
    muted: true,
    controls: false,
    background: false,
    loop: false,
    playsinline: true,
    responsive: false
  });

  player.ready()
    .then(() => player.setVolume(0))
    .then(() => player.getDuration().then(d => { duration = d; }))
    // Prime the video so frames render when seeking
    .then(() => player.play())
    .then(() => new Promise(r => setTimeout(r, 150)))
    .then(() => player.pause())
    .then(() => {
      ready = true;
      requestUpdate();
    })
    .catch(err => console.error('Vimeo init error:', err));

  function updateVideo() {
    ticking = false;
    if (!ready || !duration) return;

    let progress;
    if (isMobile) {
      // Mobile (short banner): video plays from start to end while you scroll past the banner
      const bannerBottom = container.getBoundingClientRect().bottom + window.scrollY;
      progress = Math.max(0, Math.min(1, window.scrollY / bannerBottom));
    } else {
      const maxScroll = container.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      progress = Math.max(0, Math.min(1, -container.getBoundingClientRect().top / maxScroll));
    }
    const target = Math.min(duration - 0.05, progress * duration);

    if (Math.abs(target - lastTarget) < 0.05) return;
    lastTarget = target;
    pending = target;
    processSeek();
  }

  function processSeek() {
    if (seeking || pending === null) return;
    seeking = true;
    const t = pending;
    pending = null;

    player.setCurrentTime(t)
      .catch(e => console.warn('Seek issue:', e))
      .finally(() => {
        seeking = false;
        if (pending !== null) processSeek();
      });
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateVideo);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  // cleanup when leaving the page
  return () => {
    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', requestUpdate);
    player.destroy().catch(() => {});
    delete container.dataset.init;
  };
}

export default function VimeoHero({ children }) {
  useEffect(() => {
    let cleanup = () => {};
    let stopped = false;
    const start = () => { if (!stopped) cleanup = initVimeoScroll(); };

    if (window.Vimeo) start();
    else {
      let s = document.querySelector('script[src="https://player.vimeo.com/api/player.js"]');
      if (!s) {
        s = document.createElement('script');
        s.src = 'https://player.vimeo.com/api/player.js';
        document.head.appendChild(s);
      }
      s.addEventListener('load', start);
    }
    return () => { stopped = true; cleanup(); };
  }, []);

  return (
    <div id="vimeo-scroll-container">
      <div id="vimeo-scroll-sticky">
        <div id="vimeo-scroll-player"></div>
        {children && <div className="vs-copy">{children}</div>}
      </div>
    </div>
  );
}
