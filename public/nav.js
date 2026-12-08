(() => {
  const nav = document.querySelector('.sciss-nav, .program-nav');
  const toggle = nav && nav.querySelector('.sciss-menu-toggle');
  if (!nav || !toggle) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'));
  });

  const currentPage = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.sciss-links a, .program-nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', event => {
    if (nav.classList.contains('is-open') && !nav.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
