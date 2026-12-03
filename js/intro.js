/* ============================================================================
   INTRO.JS — la page d'ouverture (JavaScript natif, aucun framework)

   SOMMAIRE
   01. Utilitaires
   02. Thème (même clé que le portfolio : le choix suit d'une page à l'autre)
   03. Ligne de rôle qui tourne
   04. Apparition au défilement
   05. Démarrage

   Rien ici n'est indispensable : sans JavaScript, la page reste lisible et
   le bouton de thème ne fait simplement rien.
   ============================================================================ */

'use strict';

/* ----------------------------------------------------------------------------
   01. UTILITAIRES
   ---------------------------------------------------------------------------- */
const $ = (sel, racine) => (racine || document).querySelector(sel);
const $$ = (sel, racine) => Array.from((racine || document).querySelectorAll(sel));

const KEY_THEME = 'adem-portfolio-theme';

// Le stockage local peut être bloqué (navigation privée, réglages). La page
// doit rester utilisable dans ce cas : on avale l'erreur.
const storage = {
  getItem(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } },
  setItem(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch (e) { /* facultatif */ } }
};

const mouvementReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------------------------------
   02. THÈME
   ---------------------------------------------------------------------------- */
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const meta = $('#theme-color');
  if (meta) meta.content = theme === 'dark' ? '#0B0C0B' : '#FFFFFF';

  const btn = $('#theme-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.setAttribute('aria-label', theme === 'dark'
      ? 'Passer au thème clair'
      : 'Passer au thème sombre');
  }
}

function initTheme() {
  const systeme = window.matchMedia('(prefers-color-scheme: dark)');
  const enregistre = storage.getItem(KEY_THEME);

  appliquerTheme(
    enregistre === 'dark' || enregistre === 'light'
      ? enregistre
      : (systeme.matches ? 'dark' : 'light')
  );

  const btn = $('#theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const suivant = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      storage.setItem(KEY_THEME, suivant);
      appliquerTheme(suivant);
    });
  }

  // Si l'utilisateur n'a jamais choisi, on suit le système en direct.
  const suivreSysteme = (e) => {
    const choix = storage.getItem(KEY_THEME);
    if (choix !== 'dark' && choix !== 'light') appliquerTheme(e.matches ? 'dark' : 'light');
  };
  if (typeof systeme.addEventListener === 'function') {
    systeme.addEventListener('change', suivreSysteme);
  } else if (typeof systeme.addListener === 'function') {
    systeme.addListener(suivreSysteme);
  }
}

/* ----------------------------------------------------------------------------
   03. LIGNE DE RÔLE QUI TOURNE

   Une seule ligne, jamais deux : le conteneur a une hauteur minimale fixée en
   CSS, donc la page ne saute pas quand la phrase change de longueur.
   ---------------------------------------------------------------------------- */
const ROLES = [
  'Je répare des machines.',
  'Je construis des interfaces.',
  'Je fabrique des images et du son.',
  "J'apprends un langage de plus.",
  'Je livre des projets finis.'
];

function initRole() {
  const el = $('#role-texte');
  if (!el) return;

  let index = 0;
  let minuterie = null;

  const suivant = () => {
    // On ne fait rien quand l'onglet est en arrière-plan ou quand la ligne a
    // défilé hors de l'écran : pas de travail pour rien.
    if (document.hidden) return;

    index = (index + 1) % ROLES.length;
    const phrase = ROLES[index];

    if (mouvementReduit()) {
      el.textContent = phrase;
      return;
    }

    // Sortie, échange, entrée. Les deux classes sont définies dans intro.css.
    el.classList.remove('est-entre');
    el.classList.add('est-sorti');

    window.setTimeout(() => {
      el.textContent = phrase;
      el.classList.remove('est-sorti');
      el.classList.add('est-entre');

      // Deux images pour laisser le navigateur peindre l'état de départ avant
      // de relancer la transition d'entrée.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.classList.remove('est-entre'));
      });
    }, mouvementReduit() ? 0 : 340);
  };

  const demarrer = () => {
    if (minuterie) return;
    minuterie = window.setInterval(suivant, 4200);
  };
  const arreter = () => {
    window.clearInterval(minuterie);
    minuterie = null;
  };

  demarrer();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) arreter();
    else demarrer();
  });

  // Hors champ : on met en pause. En champ : on reprend.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? demarrer() : arreter()));
    }, { threshold: 0 }).observe(el);
  }
}

/* ----------------------------------------------------------------------------
   04. APPARITION AU DÉFILEMENT

   Le CSS ne masque les blocs que si la classe « js-reveal » est posée sur
   <html>. Sans JavaScript, tout reste visible : aucune page blanche possible.
   ---------------------------------------------------------------------------- */
function initReveal() {
  if (mouvementReduit() || !('IntersectionObserver' in window)) return;

  const cibles = $$('.recit__entete, .prose p, .pilier, .chiffres > div, .sortie__titre, .sortie__txt, .sortie .btn');
  if (!cibles.length) return;

  document.documentElement.classList.add('js-reveal');
  cibles.forEach((el) => el.classList.add('a-reveler'));

  const observateur = new IntersectionObserver((entrees, obs) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('est-vu');
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  cibles.forEach((el) => observateur.observe(el));
}

/* ----------------------------------------------------------------------------
   05. DÉMARRAGE
   ---------------------------------------------------------------------------- */
function demarrerIntro() {
  initTheme();
  initRole();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', demarrerIntro);
} else {
  demarrerIntro();
}
