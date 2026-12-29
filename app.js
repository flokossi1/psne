// Adresse modifiable à un seul endroit.
const ADRESSE = 'Agora, 254 boulevard du Maréchal Juin, 78200 Mantes-la-Jolie';

document.documentElement.classList.add('js');
document.querySelectorAll('[data-adresse]').forEach((e) => { e.textContent = ADRESSE; });
document.querySelectorAll('[data-plan] a').forEach((e) => { e.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ADRESSE); });

const pages = [...document.querySelectorAll('.page')];
const menu = document.getElementById('menu');
const bouton = document.getElementById('bouton-menu');

function afficher(deplacerFocus) {
  const id = location.hash.slice(1);
  if (id === 'contenu') return;
  const page = pages.find((p) => p.id === id) || pages[0];
  pages.forEach((p) => p.classList.toggle('active', p === page));
  // Les sous-pages d'activité gardent « Nos activités » comme rubrique courante.
  const rubrique = ['epicerie', 'maraude', 'mission'].includes(page.id) ? 'activites' : page.id.startsWith('actu-') ? 'actualites' : page.id;
  menu.querySelectorAll('a').forEach((a) => {
    if (a.hash === '#' + rubrique || a.hash === '#' + page.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  menu.classList.remove('ouvert');
  bouton.setAttribute('aria-expanded', 'false');
  document.title = page.querySelector('h1').textContent + ' — PSNE (maquette)';
  if (deplacerFocus) {
    document.getElementById('contenu').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

bouton.addEventListener('click', () => {
  bouton.setAttribute('aria-expanded', String(menu.classList.toggle('ouvert')));
});
window.addEventListener('hashchange', () => afficher(true));

document.getElementById('formulaire').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('retour').className = 'succes';
  document.getElementById('retour').textContent = 'Maquette : le formulaire est valide, mais rien n’a été envoyé.';
});

// Échap referme le sous-menu ; il se rouvre au prochain survol ou retour au clavier.
document.querySelectorAll('header nav .avec-sous-menu, header nav .menu-item-has-children').forEach((e) => {
  const rouvrir = () => e.classList.remove('ferme');
  e.addEventListener('keydown', (t) => { if (t.key === 'Escape') { e.querySelector('a').focus(); e.classList.add('ferme'); } });
  document.addEventListener('keydown', (t) => { if (t.key === 'Escape' && e.matches(':hover')) e.classList.add('ferme'); });
  e.addEventListener('mouseleave', rouvrir);
  e.addEventListener('focusout', (t) => { if (!e.contains(t.relatedTarget)) rouvrir(); });
  e.addEventListener('click', (t) => { if (t.target.closest('.sous-menu a')) { e.classList.add('ferme'); document.activeElement.blur(); } });
});

afficher(false);

// Fil Facebook chargé seulement à la demande : aucun contact avec Meta avant le clic (RGPD).
document.querySelectorAll('[data-facebook]').forEach((b) => b.addEventListener('click', () => {
  const bloc = b.parentElement;
  const largeur = Math.min(500, Math.floor(bloc.clientWidth));
  const fil = document.createElement('iframe');
  fil.src = 'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100070371966704&tabs=timeline&width=' + largeur + '&height=700&locale=fr_FR';
  fil.title = "Fil d'actualité Facebook de Nouvel Espoir Mantes";
  fil.width = largeur;
  fil.height = 700;
  fil.style.cssText = 'border:0; overflow:hidden; max-width:100%;';
  fil.allow = 'encrypted-media; picture-in-picture; web-share';
  fil.allowFullscreen = true;
  bloc.replaceChildren(fil);
}));

document.querySelector('[data-cookies]').addEventListener('click', () => document.getElementById('gestion-cookies').showModal());
