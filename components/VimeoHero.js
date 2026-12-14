'use client';
import { useEffect } from 'react';

/* Your Vimeo scroll script, running inside Next.js.
   (A <script> tag pasted into a React page does not run, so the same code runs here instead.) */

// Use the full URL (include ?h=xxxx for unlisted videos)
const VIMEO_URL = 'https://vimeo.com/1255122295';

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

    const maxScroll = container.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return;

    const progress = Math.max(0, Math.min(1, -container.getBoundingClientRect().top / maxScroll));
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

  // Mobile: seeking a Vimeo video while paused does not update the picture on phones,
  // so here the video plays while you scroll and pauses when you stop scrolling.
  let playing = false, stopTimer = null;
  function mobileScroll() {
    if (!ready) return;
    if (container.getBoundingClientRect().bottom < 0) return; // banner off screen
    if (!playing) {
      playing = true;
      player.play().catch(() => { playing = false; });
    }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      player.pause().catch(() => {});
      playing = false;
    }, 180);
  }
  if (isMobile) player.setLoop(true).catch(() => {});

  const onScroll = isMobile ? mobileScroll : requestUpdate;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', requestUpdate);

  // cleanup when leaving the page
  return () => {
    clearTimeout(stopTimer);
    window.removeEventListener('scroll', onScroll);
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
