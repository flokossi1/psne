// Apparition douce des blocs au défilement. Sans JavaScript ou si l'animation est refusée, tout reste visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observateur = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('cache'); observateur.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.apparait').forEach((e) => {
    if (e.getBoundingClientRect().top > innerHeight || !e.offsetParent) { e.classList.add('cache'); observateur.observe(e); }
  });
}
