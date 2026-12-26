import './styles/index.css';
import './styles/sections.css';

import { siteConfig } from './config/siteConfig.js';
import { createAudioFeedback } from './modules/audio.js';
import { renderContent } from './modules/renderContent.js';
import { createScene3D } from './modules/scene3d.js';
import { initScrollSystem } from './modules/scroll.js';
import { initMagneticCursor } from './modules/cursor.js';
import { runPreloader } from './modules/preloader.js';

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

function init() {
  const audio = createAudioFeedback();

  // Populate DOM from centralized editable siteConfig
  renderContent(siteConfig, { audio, onToast: showToast });

  // Mount Three.js sculptural liquid-chrome torus knot
  const canvas = document.getElementById('webgl-canvas');
  const scene3d = canvas ? createScene3D(canvas, siteConfig.moods, 'ice') : null;

  // Wire Lenis smooth scroll + custom interactive right-edge scrollbar
  initScrollSystem({ scene3d, audio });

  // Wire custom magnetic cursor (desktop fine pointer only)
  const cursor = initMagneticCursor(audio);
  cursor?.refresh();

  // Wire Web Audio SFX toggle (off by default)
  const audioToggle = document.getElementById('audio-toggle');
  audioToggle?.addEventListener('click', () => {
    const enabled = audio.toggle();
    audioToggle.setAttribute('aria-pressed', String(enabled));
    audioToggle.setAttribute('title', enabled ? 'Sound effects (on)' : 'Sound effects (off)');
    showToast(enabled ? 'UI sound effects enabled' : 'UI sound effects muted');
  });

  // Wire floating 3D scene control pill (Pause/Play + Lighting Mood)
  const pauseBtn = document.getElementById('scene-pause-btn');
  let paused = false;
  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Resume 3D rotation' : 'Pause 3D rotation');
    scene3d?.setPaused(paused);
    audio.click();
    showToast(paused ? '3D motion paused' : '3D motion resumed');
  });

  const moodButtons = Array.from(document.querySelectorAll('.mood-btn'));
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const moodKey = btn.dataset.mood;
      if (!moodKey || !siteConfig.moods[moodKey]) return;

      document.documentElement.setAttribute('data-mood', moodKey);
      scene3d?.setMood(moodKey);
      audio.chime();

      moodButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Cinematic NM monogram curtain preloader synchronized with fonts
  const fontsReady = document.fonts?.ready || Promise.resolve();
  runPreloader({
    readyPromise: fontsReady,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
