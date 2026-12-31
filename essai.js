// Apparition douce des blocs au défilement. Sans JavaScript ou si l'animation est refusée, tout reste visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observateur = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('cache'); observateur.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.apparait').forEach((e) => {
    if (e.getBoundingClientRect().top > innerHeight || !e.offsetParent) { e.classList.add('cache'); observateur.observe(e); }
  });

  // Compteurs animés des chiffres clés de l'accueil, une seule fois, quand le chiffre devient visible.
  // Les lecteurs d'écran gardent la valeur finale (.lu) ; le texte d'origine est rétabli à la fin.
  const DUREE = 1600;
  const compteurs = new Map();
  const terminer = (dd) => {
    const c = compteurs.get(dd);
    if (!c) return;
    c.anime.remove();
    c.lu.replaceWith(c.texte);
    compteurs.delete(dd);
    visibles.unobserve(dd);
  };
  const compter = (dd) => {
    const { anime, valeur } = compteurs.get(dd);
    const bloc = dd.closest('.apparait');
    let debut;
    const etape = (t) => {
      if (!compteurs.has(dd)) return;
      if (debut === undefined || bloc?.classList.contains('cache')) debut = t; // attend l'apparition du bloc
      const avance = Math.min((t - debut) / DUREE, 1);
      if (avance === 1) { terminer(dd); return; }
      const n = Math.round(valeur * (1 - (1 - avance) ** 3));
      anime.textContent = String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
      requestAnimationFrame(etape);
    };
    requestAnimationFrame(etape);
  };
  const visibles = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) { visibles.unobserve(e.target); compter(e.target); }
  }), { threshold: 1 });
  document.querySelectorAll('#accueil .chiffres dd').forEach((dd) => {
    const texte = dd.lastChild;
    const valeur = Number(texte.textContent.replace(/\D/g, ''));
    if (!valeur) return;
    const anime = document.createElement('span');
    anime.className = 'compteur';
    anime.setAttribute('aria-hidden', 'true');
    anime.textContent = '0';
    const lu = document.createElement('span');
    lu.className = 'lu';
    lu.textContent = texte.textContent;
    texte.replaceWith(anime, lu);
    compteurs.set(dd, { anime, lu, texte, valeur });
    visibles.observe(dd);
  });
  addEventListener('beforeprint', () => [...compteurs.keys()].forEach(terminer));
}
