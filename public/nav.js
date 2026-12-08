(() => {
  function initNav() {
    const nav = document.querySelector('.sciss-nav, .program-nav');
    const toggle = nav && nav.querySelector('.sciss-menu-toggle');
    if (!nav || !toggle || nav.dataset.navBound) return;
    nav.dataset.navBound = '1';

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => {
      setOpen(!nav.classList.contains('is-open'));
    });

    const currentPage = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.sciss-links a, .program-nav-links a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.setAttribute('aria-current', 'page');
      }
      link.addEventListener('click', () => setOpen(false));
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.program-card, .white-info-card, .highlight-card, .staff-card, .gallery-grid img, .fact'
    );
    if (!targets.length) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el, idx) => {
      el.classList.add('reveal-on-scroll');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
      observer.observe(el);
    });
  }

  if (!window.__scissGlobalListeners) {
    window.__scissGlobalListeners = true;
    document.addEventListener('click', (event) => {
      const nav = document.querySelector('.sciss-nav, .program-nav');
      const toggle = nav && nav.querySelector('.sciss-menu-toggle');
      if (nav && nav.classList.contains('is-open') && !nav.contains(event.target)) {
        nav.classList.remove('is-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      const nav = document.querySelector('.sciss-nav, .program-nav');
      const toggle = nav && nav.querySelector('.sciss-menu-toggle');
      if (event.key === 'Escape' && nav && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      }
    });
  }

  document.addEventListener('astro:page-load', () => {
    initNav();
    initScrollReveal();
  });
})();
