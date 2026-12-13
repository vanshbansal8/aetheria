/* ==========================================================================
   AETHERIA // Shared Layout, Navigation, Interactions & WEBVERSE Attribution
   Creator Instagram: https://www.instagram.com/vanshbansal_08/
   ========================================================================== */

(function () {
  const CREATOR_IG = 'https://www.instagram.com/vanshbansal_08/';
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  const pages = [
    { num: '01', label: 'Home', href: 'index.html' },
    { num: '02', label: 'Studio', href: 'studio.html' },
    { num: '03', label: 'Projects', href: 'projects.html' },
    { num: '04', label: 'Case Study', href: 'case-study.html' },
    { num: '05', label: '3D Observatory', href: 'observatory.html' },
    { num: '06', label: 'Capabilities', href: 'services.html' },
    { num: '07', label: 'Commissions', href: 'pricing.html' },
    { num: '08', label: 'Journal', href: 'journal.html' },
    { num: '09', label: 'Contact', href: 'contact.html' },
    { num: '10', label: 'Privacy Policy', href: 'privacy.html' },
    { num: '11', label: 'Cookie Policy', href: 'cookies.html' },
    { num: '12', label: 'Terms & Conditions', href: 'terms.html' }
  ];

  // Inject Header & Fullscreen Overlay
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    const primaryNav = pages.slice(0, 7).filter(p => p.href !== 'case-study.html');
    headerMount.innerHTML = `
      <header class="site-header">
        <div class="nav-inner">
          <a href="index.html" class="brand-link" aria-label="AETHERIA Home">
            <img src="assets/logo.svg" alt="AETHERIA Orbital Mark" />
            <span class="brand-wordmark">AETHERIA</span>
          </a>
          <ul class="nav-links">
            ${primaryNav.map(p => `
              <li><a href="${p.href}" class="${currentFile === p.href ? 'active' : ''}">${p.label}</a></li>
            `).join('')}
            <li><a href="contact.html" class="${currentFile === 'contact.html' ? 'active' : ''}">Contact</a></li>
          </ul>
          <div class="nav-actions">
            <a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer" class="btn btn-creator">
              Follow the Creator ↗
            </a>
            <button class="menu-toggle" id="menuToggle" aria-expanded="false" aria-label="Toggle Menu">
              <span>Index</span>
              <span>[12]</span>
            </button>
          </div>
        </div>
      </header>
      <div class="nav-overlay" id="navOverlay" aria-hidden="true">
        <div class="overlay-grid">
          <div>
            <div class="eyebrow">Complete 12-Page Architecture</div>
            <ul class="overlay-links">
              ${pages.map(p => `
                <li><a href="${p.href}"><span>${p.num}</span>${p.label}</a></li>
              `).join('')}
            </ul>
          </div>
          <div class="overlay-meta">
            <div class="eyebrow">WEBVERSE Flagship</div>
            <p class="card-desc">
              AETHERIA is a real-time Three.js spatial design & cosmological architecture showcase built for high-converting digital flagships.
            </p>
            <div>
              <div class="telemetry-label">Creator & Engineer</div>
              <p style="margin-bottom: 14px; font-weight: 600;">Vansh Bansal — WEBVERSE Studio</p>
              <a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Follow @vanshbansal_08 on IG ↗
              </a>
            </div>
            <div>
              <div class="telemetry-label">Coordinates</div>
              <p style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary);">
                29.6857° N, 76.9905° E // ORBITAL RELAY ACTIVE
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Inject Footer & Floating Creator Button
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-link" style="margin-bottom: 16px;">
                <img src="assets/logo.svg" alt="AETHERIA Logo" />
                <span class="brand-wordmark">AETHERIA</span>
              </a>
              <p class="card-desc" style="max-width: 340px;">
                Cosmological architecture, real-time WebGL engineering, and spatial brand flagships. Engineered to captivate and convert.
              </p>
              <a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer" class="btn btn-creator">
                Follow the Creator (@vanshbansal_08) ↗
              </a>
            </div>
            <div class="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="studio.html">The Atelier</a></li>
                <li><a href="projects.html">Selected Works</a></li>
                <li><a href="case-study.html">Case Study: HELIOS-IX</a></li>
                <li><a href="observatory.html">3D WebGL Observatory</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Practice</h4>
              <ul>
                <li><a href="services.html">Capabilities</a></li>
                <li><a href="pricing.html">Commissions & Tiers</a></li>
                <li><a href="journal.html">Transmissions Journal</a></li>
                <li><a href="contact.html">Initiate Transmission</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Compliance</h4>
              <ul>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="cookies.html">Cookie Policy</a></li>
                <li><a href="terms.html">Terms & Conditions</a></li>
                <li><a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer">Instagram (@vanshbansal_08)</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 AETHERIA Spatial Atelier. All rights reserved.</span>
            <span>Part of the <strong style="color: var(--text-primary);">WEBVERSE</strong> Portfolio Collection — Crafted by <a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-gold); text-decoration: none;">@vanshbansal_08</a></span>
          </div>
        </div>
      </footer>
      <a href="${CREATOR_IG}" target="_blank" rel="noopener noreferrer" class="creator-float" aria-label="Follow the Creator Vansh Bansal on Instagram">
        <span class="creator-pulse"></span>
        <span>Follow the Creator</span>
        <span style="color: var(--accent-gold);">@vanshbansal_08 ↗</span>
      </a>
      <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Cookie Preferences">
        <div class="telemetry-label" style="color: var(--accent-gold);">Telemetry & Cookies</div>
        <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 8px 0 14px;">
          We use essential local storage for WebGL performance and session state. Review our <a href="cookies.html" style="color: var(--text-primary);">Cookie Policy</a>.
        </p>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-primary" id="acceptCookies" style="padding: 8px 16px; font-size: 0.72rem;">Accept</button>
          <button class="btn" id="declineCookies" style="padding: 8px 16px; font-size: 0.72rem;">Essential Only</button>
        </div>
      </div>
    `;
  }

  // Menu Overlay Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navOverlay = document.getElementById('navOverlay');
  if (menuToggle && navOverlay) {
    menuToggle.addEventListener('click', () => {
      const open = navOverlay.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      navOverlay.setAttribute('aria-hidden', String(!open));
      menuToggle.querySelector('span').textContent = open ? 'Close' : 'Index';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navOverlay.classList.contains('is-open')) {
        menuToggle.click();
      }
    });
  }

  // Preloader (Runs once per session for snappy multi-page navigation)
  const preloader = document.getElementById('preloader');
  if (preloader) {
    if (sessionStorage.getItem('aetheria_loaded')) {
      preloader.remove();
    } else {
      const fill = preloader.querySelector('.preloader-fill');
      const pct = preloader.querySelector('.preloader-pct');
      let progress = 0;
      const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 18) + 12;
        if (progress >= 100) {
          progress = 100;
          clearInterval(timer);
          if (fill) fill.style.width = '100%';
          if (pct) pct.textContent = '100%';
          setTimeout(() => {
            preloader.classList.add('is-done');
            sessionStorage.setItem('aetheria_loaded', '1');
          }, 220);
        } else {
          if (fill) fill.style.width = progress + '%';
          if (pct) pct.textContent = progress + '%';
        }
      }, 65);
    }
  }

  // Custom Magnetic Cursor
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let rx = cx, ry = cy;

  window.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    dot.style.left = cx + 'px';
    dot.style.top = cy + 'px';
  });

  function renderCursor() {
    rx += (cx - rx) * 0.16;
    ry += (cy - ry) * 0.16;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, select, textarea, .glass-card')) {
      ring.classList.add('is-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, input, select, textarea, .glass-card')) {
      ring.classList.remove('is-hover');
    }
  });

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in-view'));
  }

  // Filterable Grids (Projects & Journal)
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = group.querySelectorAll('.filter-btn');
    const targetId = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(`[data-filter-target="${targetId}"] [data-category]`);

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        items.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          item.style.display = (cat === 'all' || itemCat === cat) ? '' : 'none';
        });
      });
    });
  });

  // Accordions (Pricing FAQ)
  document.querySelectorAll('.accordion-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      item.classList.toggle('open');
      const icon = btn.querySelector('span:last-child');
      if (icon) icon.textContent = item.classList.contains('open') ? '−' : '+';
    });
  });

  // Cookie Consent Banner
  const banner = document.getElementById('cookieBanner');
  if (banner && !localStorage.getItem('aetheria_cookie_choice')) {
    setTimeout(() => banner.classList.add('show'), 1400);
    const closeBanner = (choice) => {
      localStorage.setItem('aetheria_cookie_choice', choice);
      banner.classList.remove('show');
    };
    const acc = document.getElementById('acceptCookies');
    const dec = document.getElementById('declineCookies');
    if (acc) acc.addEventListener('click', () => closeBanner('accepted'));
    if (dec) dec.addEventListener('click', () => closeBanner('essential'));
  }
})();
