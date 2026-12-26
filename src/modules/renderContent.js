import { initTiltCards } from './cursor.js';

/**
 * Hydrates all visible personal content from src/config/siteConfig.js
 * and wires filter tabs + copy-to-clipboard email toast.
 */

export function renderContent(config, { audio, onToast }) {
  // Header brand
  const monogramEl = document.getElementById('brand-monogram');
  const brandNameEl = document.getElementById('brand-name');
  if (monogramEl) monogramEl.textContent = config.identity.monogram;
  if (brandNameEl) brandNameEl.textContent = config.identity.name;

  // Nav links & custom scrollbar section markers
  const navEl = document.getElementById('site-nav');
  const markersEl = document.getElementById('scrollbar-markers');
  if (navEl) {
    navEl.innerHTML = config.nav
      .map(
        (item) => `
        <a href="#${item.id}" class="nav-link" data-magnetic>
          <span class="nav-link-index">${item.index}</span>
          <span>${item.label}</span>
        </a>`
      )
      .join('');
  }
  if (markersEl) {
    markersEl.innerHTML = config.nav
      .map(
        (item) => `
        <button type="button" class="scrollbar-marker" data-target="${item.id}" aria-label="Jump to ${item.label}">
          ${item.index}
        </button>`
      )
      .join('');
  }

  // Hero
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText('hero-role', config.identity.role);
  setText('hero-first-name', config.identity.firstName);
  setText('hero-last-name', config.identity.lastName);
  setText('hero-tagline', config.identity.tagline);

  // About
  setText('about-eyebrow', config.about.eyebrow);
  setText('about-statement', config.about.statement);
  const paraWrap = document.getElementById('about-paragraphs');
  if (paraWrap) {
    paraWrap.innerHTML = config.about.paragraphs.map((p) => `<p>${p}</p>`).join('');
  }
  const highlightsWrap = document.getElementById('about-highlights');
  if (highlightsWrap) {
    highlightsWrap.innerHTML = config.about.highlights
      .map(
        (h) => `
        <div class="highlight-item">
          <dt>${h.label}</dt>
          <dd>${h.value}</dd>
        </div>`
      )
      .join('');
  }

  // Explore (Unified Interests & Hobbies)
  setText('explore-eyebrow', config.explore.eyebrow);
  setText('explore-heading', config.explore.heading);
  setText('explore-subheading', config.explore.subheading);

  const filterBar = document.getElementById('explore-filters');
  const grid = document.getElementById('explore-grid');

  if (grid) {
    grid.innerHTML = config.explore.items
      .map(
        (item) => `
        <article class="tilt-card reveal-on-scroll" data-category="${item.category}" id="card-${item.id}">
          <div class="card-top">
            <span class="card-index">${item.index}</span>
            <span class="card-category">${item.category}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${item.title}</h3>
            <p class="card-subtitle">${item.subtitle}</p>
            <p class="card-desc">${item.description}</p>
          </div>
          <div class="card-tags">
            ${item.tags.map((t) => `<span class="card-tag">${t}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
    initTiltCards();
  }

  if (filterBar && grid) {
    filterBar.innerHTML = `
      <span class="filter-indicator" id="filter-indicator" aria-hidden="true"></span>
      ${config.explore.filters
        .map(
          (f, i) => `
          <button
            type="button"
            class="filter-btn${i === 0 ? ' is-active' : ''}"
            role="tab"
            aria-selected="${i === 0 ? 'true' : 'false'}"
            data-filter="${f.id}"
            id="filter-${f.id}"
            data-magnetic
          >
            ${f.label}
          </button>`
        )
        .join('')}
    `;

    const indicator = document.getElementById('filter-indicator');
    const buttons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const cards = Array.from(grid.querySelectorAll('.tilt-card'));

    function moveIndicator(activeBtn) {
      if (!indicator || !activeBtn) return;
      indicator.style.width = `${activeBtn.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeBtn.offsetLeft - 4.8}px)`;
    }

    // Align indicator once layout settles
    requestAnimationFrame(() => moveIndicator(buttons[0]));
    window.addEventListener('resize', () => {
      const current = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
      moveIndicator(current);
    });

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        moveIndicator(btn);
        audio?.click();

        cards.forEach((card) => {
          const matches = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !matches);
          if (matches) {
            card.classList.add('is-inview');
          }
        });
      });
    });
  }

  // Connect & Footer
  setText('connect-eyebrow', config.connect.eyebrow);
  setText('connect-heading', config.connect.heading);
  setText('connect-subheading', config.connect.subheading);
  setText('connect-email', config.connect.email);
  setText('footer-copy', `© ${new Date().getFullYear()} ${config.identity.name} — ${config.connect.footerNote}`);

  const socialRow = document.getElementById('social-row');
  if (socialRow) {
    socialRow.innerHTML = config.connect.socials
      .map(
        (s) => `
        <a
          href="${s.href}"
          class="social-link"
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
        >
          <span>${s.label}</span>
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
          </svg>
        </a>`
      )
      .join('');
  }

  // Copy-to-clipboard email button
  const emailBtn = document.getElementById('email-copy-btn');
  const emailBadge = document.getElementById('email-copy-badge');
  emailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(config.connect.email);
    } catch {
      // Fallback for non-secure contexts
      const input = document.createElement('input');
      input.value = config.connect.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    audio?.chime();
    emailBtn.classList.add('is-copied');
    if (emailBadge) emailBadge.textContent = 'Copied';
    onToast?.(`Copied ${config.connect.email}`);
    setTimeout(() => {
      emailBtn.classList.remove('is-copied');
      if (emailBadge) emailBadge.textContent = 'Copy';
    }, 2000);
  });
}
