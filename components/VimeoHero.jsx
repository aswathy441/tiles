'use client';
import { useEffect } from 'react';

// Vimeo only (desktop + mobile)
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
    .then(() => player.play())
    .then(() => new Promise(r => setTimeout(r, 150)))
    .then(() => player.pause())
    .then(() => { ready = true; requestUpdate(); })
    .catch(err => console.error('Vimeo init error:', err));

  // scroll progress 0..1 through the tall container
  function getProgress() {
    const sticky = document.getElementById('vimeo-scroll-sticky');
    const maxScroll = container.offsetHeight - (sticky ? sticky.offsetHeight : window.innerHeight);
    if (maxScroll <= 0) return 0;
    return Math.max(0, Math.min(1, -container.getBoundingClientRect().top / maxScroll));
  }
  function hasRunway() {
    const sticky = document.getElementById('vimeo-scroll-sticky');
    return !!sticky && container.offsetHeight - sticky.offsetHeight > 1;
  }
  function getTarget() {
    return Math.min(duration - 0.05, getProgress() * duration);
  }

  /* ---------- DESKTOP: scrub frame by frame ---------- */
  function updateVideo() {
    ticking = false;
    if (!ready || !duration) return;
    const target = getTarget();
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

  /* ---------- MOBILE: play while scrolling, pause when you stop,
     and keep the video position in step with the scroll position ---------- */
  let playing = false, stopTimer = null, syncTimer = null, syncing = false;

  function startSync() {
    if (syncTimer) return;
    syncTimer = setInterval(() => {
      if (syncing || !playing || !hasRunway()) return;
      syncing = true;
      player.getCurrentTime()
        .then(cur => {
          const target = getTarget();
          if (Math.abs(cur - target) > 0.4) return player.setCurrentTime(target);
        })
        .catch(() => {})
        .finally(() => { syncing = false; });
    }, 250);
  }
  function stopSync() {
    clearInterval(syncTimer);
    syncTimer = null;
  }

  function mobileScroll() {
    if (!ready || !duration) return;
    const rect = container.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return; // banner off screen

    if (!playing) {
      playing = true;
      Promise.resolve(hasRunway() ? player.setCurrentTime(getTarget()) : null)
        .catch(() => {})
        .then(() => player.play())
        .then(startSync)
        .catch(() => { playing = false; });
    }

    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      player.pause().catch(() => {});
      playing = false;
      stopSync();
    }, 180);
  }
  if (isMobile) player.setLoop(true).catch(() => {});

  const onScroll = isMobile ? mobileScroll : requestUpdate;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', requestUpdate);

  return () => {
    clearTimeout(stopTimer);
    stopSync();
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
