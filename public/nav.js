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

  document.addEventListener('astro:page-load', initNav);
})();
