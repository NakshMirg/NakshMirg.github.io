import Lenis from 'lenis';

/**
 * Smooth Lenis inertia scroll + custom interactive right-edge rail scrollbar
 * + section markers + IntersectionObserver reveals + active nav state.
 */

export function initScrollSystem({ scene3d, audio }) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const track = document.getElementById('scrollbar-track');
  const fill = document.getElementById('scrollbar-fill');
  const thumb = document.getElementById('scrollbar-thumb');
  const percentEl = document.getElementById('scrollbar-percent');

  const sections = Array.from(document.querySelectorAll('main > .section'));
  const navLinks = () => Array.from(document.querySelectorAll('.nav-link'));
  const markers = () => Array.from(document.querySelectorAll('.scrollbar-marker'));

  let lenis = null;
  if (!prefersReduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  function updateUI(scrollY) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
    const pct = progress * 100;

    scene3d?.setScrollProgress(progress);

    if (fill) fill.style.height = `${pct.toFixed(2)}%`;
    if (thumb) thumb.style.top = `${pct.toFixed(2)}%`;
    if (percentEl) percentEl.textContent = `${String(Math.round(pct)).padStart(2, '0')}%`;
    if (track) track.setAttribute('aria-valuenow', String(Math.round(pct)));

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }

    // Active section detection based on viewport midpoint
    const mid = scrollY + window.innerHeight * 0.42;
    let activeId = sections[0]?.id || 'hero';
    for (const sec of sections) {
      if (sec.offsetTop <= mid) {
        activeId = sec.id;
      }
    }

    navLinks().forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });

    markers().forEach((marker) => {
      marker.classList.toggle('is-active', marker.dataset.target === activeId);
    });
  }

  if (lenis) {
    lenis.on('scroll', ({ scroll }) => updateUI(scroll));
  }
  window.addEventListener('scroll', () => updateUI(window.scrollY), { passive: true });
  window.addEventListener('resize', () => updateUI(window.scrollY), { passive: true });
  updateUI(window.scrollY);

  function scrollToTarget(target) {
    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { duration: 1.05 });
      else window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.1 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }

  // Smooth anchor navigation
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        audio?.click();
        scrollToTarget(href);
      }
    }

    const marker = e.target.closest('.scrollbar-marker');
    if (marker && marker.dataset.target) {
      audio?.click();
      scrollToTarget(`#${marker.dataset.target}`);
    }
  });

  // Back to top button
  const backToTop = document.getElementById('back-to-top');
  backToTop?.addEventListener('click', () => {
    audio?.click();
    scrollToTarget(0);
  });

  // Interactive click & drag on custom scrollbar track
  if (track) {
    let dragging = false;

    function scrubToClientY(clientY) {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const dest = ratio * maxScroll;
      if (lenis) lenis.scrollTo(dest, { immediate: true });
      else window.scrollTo(0, dest);
    }

    track.addEventListener('pointerdown', (e) => {
      dragging = true;
      track.setPointerCapture(e.pointerId);
      scrubToClientY(e.clientY);
    });

    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      scrubToClientY(e.clientY);
    });

    track.addEventListener('pointerup', (e) => {
      dragging = false;
      try {
        track.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    });

    track.addEventListener('keydown', (e) => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const step = window.innerHeight * 0.5;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToTarget(Math.min(maxScroll, window.scrollY + step));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToTarget(Math.max(0, window.scrollY - step));
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToTarget(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToTarget(maxScroll);
      }
    });
  }

  // IntersectionObserver for scroll reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

  return { scrollToTarget, refresh: () => updateUI(window.scrollY) };
}
