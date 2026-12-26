/**
 * Custom magnetic cursor (desktop fine pointer) and 3D perspective tilt sheen cards.
 */

export function initMagneticCursor(audio) {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReduced) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  document.body.classList.add('has-custom-cursor');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let isVisible = false;
  let activeMagnet = null;

  window.addEventListener(
    'pointermove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    isVisible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
  });

  function bindMagneticTargets() {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      if (el.dataset.magneticBound === 'true') return;
      el.dataset.magneticBound = 'true';

      el.addEventListener('pointerenter', () => {
        activeMagnet = el;
        dot.classList.add('is-hovering');
        ring.classList.add('is-hovering');
        audio?.hover();
      });

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate3d(${relX * 0.14}px, ${relY * 0.14}px, 0)`;
      });

      el.addEventListener('pointerleave', () => {
        activeMagnet = null;
        dot.classList.remove('is-hovering');
        ring.classList.remove('is-hovering');
        el.style.transform = '';
      });
    });
  }

  bindMagneticTargets();

  function render() {
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

    let targetX = mouseX;
    let targetY = mouseY;

    if (activeMagnet) {
      const rect = activeMagnet.getBoundingClientRect();
      targetX = (mouseX + (rect.left + rect.width / 2)) * 0.5;
      targetY = (mouseY + (rect.top + rect.height / 2)) * 0.5;
    }

    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  return { refresh: bindMagneticTargets };
}

export function initTiltCards() {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReduced) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotX = (0.5 - py) * 11;
      const rotY = (px - 0.5) * 11;

      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}
