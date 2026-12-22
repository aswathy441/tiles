'use client';
import { useEffect } from 'react';

/* Your Vimeo scroll script, running inside Next.js.
   (A <script> tag pasted into a React page does not run, so the same code runs here instead.) */

// Use the full URL (include ?h=xxxx for unlisted videos)
const VIMEO_URL = 'https://vimeo.com/1255122295';


function getProgress(container) {
  const maxScroll = container.offsetHeight - window.innerHeight;
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, -container.getBoundingClientRect().top / maxScroll));
}

/* ---------- Vimeo scroll-scrub (desktop + mobile) ---------- */
function initScrollVideo(container, mount) {
  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  let duration = 0, ready = false, ticking = false;
  let lastTarget = -1, seeking = false, pending = null;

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

  // Each step is allowed to fail on its own (phones can refuse the first play()),
  // so the banner never gets stuck on a blank screen.
  const safe = (fn) => () => Promise.resolve().then(fn).catch(err => console.warn('Vimeo step skipped:', err && err.name));

  // The Vimeo player inside the iframe sometimes keeps the tiny size it had when it started
  // (the video then shows small in the top-left corner). Changing the iframe width by a hair
  // and back makes it re-measure itself and fill the banner.
  function nudgeLayout() {
    const f = mount.querySelector('iframe');
    if (!f) return;
    f.style.setProperty('width', 'calc(100% - 1px)', 'important');
    setTimeout(() => f.style.removeProperty('width'), 120);
  }
  const nudgeTimers = [400, 1200, 2500].map(ms => setTimeout(nudgeLayout, ms));
  const onWindowResize = () => nudgeLayout();
  window.addEventListener('resize', onWindowResize);
  window.addEventListener('orientationchange', onWindowResize);

  player.ready()
    .then(() => nudgeLayout())
    .then(safe(() => player.setVolume(0)))
    .then(() => player.getDuration().then(d => { duration = d; }))
    .then(safe(() => player.play()))
    .then(() => new Promise(r => setTimeout(r, 300)))
    .then(safe(() => player.pause()))
    .then(safe(() => player.setCurrentTime(0.05)))
    .then(() => {
      nudgeLayout();
      ready = true;
      requestUpdate();
    })
    .catch(err => console.error('Vimeo init error:', err));

  function updateVideo() {
    ticking = false;
    if (!ready || !duration) return;

    const maxScroll = container.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return;

    const progress = getProgress(container);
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

    if (isMobile) keepPlayingWhileScrolling();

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

  // Phones only redraw the Vimeo picture while the video is "playing", not while paused.
  // So on mobile the video stays playing during scrolling (we keep jumping it to the scroll
  // position) and is paused ~200ms after the scrolling stops.
  let playing = false, stopTimer = null;
  function keepPlayingWhileScrolling() {
    if (!playing) {
      playing = true;
      player.play().catch(() => { playing = false; });
    }
    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      player.pause().catch(() => {});
      playing = false;
      if (pending === null && lastTarget >= 0) player.setCurrentTime(lastTarget).catch(() => {});
    }, 200);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  return () => {
    nudgeTimers.forEach(clearTimeout);
    window.removeEventListener('resize', onWindowResize);
    window.removeEventListener('orientationchange', onWindowResize);
    clearTimeout(stopTimer);
    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', requestUpdate);
    player.destroy().catch(() => {});
  };
}

function initScroll() {
  const container = document.getElementById('vimeo-scroll-container');
  const mount = document.getElementById('vimeo-scroll-player');
  if (!container || !mount || container.dataset.init) return () => {};
  container.dataset.init = 'true';

  const stop = initScrollVideo(container, mount);

  return () => { stop(); delete container.dataset.init; };
}

export default function VimeoHero({ children }) {
  useEffect(() => {
    let cleanup = () => {};
    let stopped = false;
    const start = () => { if (!stopped) cleanup = initScroll(); };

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
