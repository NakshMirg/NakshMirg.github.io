/**
 * Cinematic curtain preloader with NM monogram stroke draw and 00-100 counter.
 * Guarantees crisp reveal timing while ensuring fonts & first 3D frame are ready.
 */

export function runPreloader({ onRevealStart, readyPromise }) {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');

  if (!preloader || !counterEl) {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-revealed');
    onRevealStart?.();
    return;
  }

  document.body.classList.add('is-loading');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    counterEl.textContent = '100';
    preloader.classList.add('is-revealing', 'is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-revealed');
    onRevealStart?.();
    return;
  }

  const minDuration = 1350;
  const startTime = performance.now();
  let readyResolved = false;

  Promise.resolve(readyPromise).finally(() => {
    readyResolved = true;
  });

  function pad(num) {
    return String(Math.round(num)).padStart(2, '0');
  }

  function tick(now) {
    const elapsed = now - startTime;
    const rawProgress = Math.min(elapsed / minDuration, 1);
    // Ease out cubic for snappy, confident count-up
    const eased = 1 - Math.pow(1 - rawProgress, 3);
    const displayValue = readyResolved ? eased * 100 : Math.min(eased * 94, 94);

    counterEl.textContent = pad(displayValue);

    if (rawProgress < 1 || !readyResolved) {
      requestAnimationFrame(tick);
      return;
    }

    counterEl.textContent = '100';

    // Short beat at 100 before curtains part
    setTimeout(() => {
      preloader.classList.add('is-revealing');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-revealed');
      onRevealStart?.();

      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 1050);
    }, 180);
  }

  requestAnimationFrame(tick);
}
