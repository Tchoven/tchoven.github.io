(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir menu'); nav.classList.remove('is-open'); };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', (event) => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else revealItems.forEach((item) => item.classList.add('is-visible'));

  const lightbox = document.querySelector('#lightbox');
  const galleryImages = [...document.querySelectorAll('[data-gallery-image]')];
  const albumTriggers = [...document.querySelectorAll('[data-gallery-open]')];
  if (lightbox && galleryImages.length) {
    const photo = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const close = lightbox.querySelector('.lightbox-close');
    let current = 0;
    const show = (index) => {
      current = (index + galleryImages.length) % galleryImages.length;
      const item = galleryImages[current];
      photo.src = item.dataset.full;
      photo.alt = item.querySelector('img')?.alt || `Fotografia ${current + 1}`;
      caption.textContent = `${current + 1} de ${galleryImages.length} · Fotos por Marcos Hupalo`;
    };
    const open = (index) => { show(index); lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; close.focus(); };
    const shut = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; (albumTriggers[0] || galleryImages[current])?.focus(); };
    galleryImages.forEach((item, index) => item.addEventListener('click', () => open(index)));
    albumTriggers.forEach((item) => item.addEventListener('click', () => open(Number(item.dataset.start || 0))));
    close.addEventListener('click', shut);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) shut(); });
    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') shut();
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
  }
})();
