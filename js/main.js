/* ============================================================================
   MAIN.JS — logique du portfolio (JavaScript natif, aucun framework)

   SOMMAIRE
   01. État & utilitaires
   02. Langue
   03. Thème
   04. Navigation
   05. Barre de progression
   06. Compétences (données -> DOM, jauges et contextes)
   07. Projets (données -> DOM, filtres, recherche, accordéon)
   08. Formulaire de contact
   09. Modales (diagnostic + détails projet)
   10. Petits détails (copie courriel, année, horloge)
   ============================================================================ */

'use strict';

/* ----------------------------------------------------------------------------
   01. ÉTAT & UTILITAIRES
   ---------------------------------------------------------------------------- */
const state = {
  lang: 'fr',
  cat: 'all',
  query: ''
};

const KEY_LANG = 'adem-portfolio-lang';
const KEY_THEME = 'adem-portfolio-theme';
const KEY_DRAFT = 'adem-contact-draft';

// Le site reste utilisable si le navigateur bloque le stockage local.
const storage = {
  getItem(key) { try { return localStorage.getItem(key); } catch (error) { return null; } },
  setItem(key, value) { try { localStorage.setItem(key, value); } catch (error) { /* facultatif */ } },
  removeItem(key) { try { localStorage.removeItem(key); } catch (error) { /* facultatif */ } }
};

/** Traduit une clé dans la langue courante. Retourne '' si absente. */
function t(key) {
  const dict = I18N_TRANSLATIONS[state.lang];
  return (dict && dict[key]) || '';
}

/** Neutralise le HTML d'une chaîne avant injection. */
function esc(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

/** Compteur de caractères du formulaire (appelé aussi au changement de langue).
 *  Il affiche la place restante sur le maximum autorisé, pas le minimum requis :
 *  un compteur qui monte vers 2000 se comprend d'un coup d'œil. */
function majCompteur() {
  const compteur = $('#char-count');
  const message = $('#message');
  if (!compteur || !message) return;
  const max = (typeof CONTACT_CONFIG !== 'undefined' && CONTACT_CONFIG.limites)
    ? CONTACT_CONFIG.limites.message : 2000;
  const n = message.value.length;
  compteur.textContent = n + ' / ' + max;
  compteur.style.color = n > max * 0.9 ? 'var(--err)' : (n >= 10 ? 'var(--ok)' : '');
}

/* ----------------------------------------------------------------------------
   02. LANGUE
   ---------------------------------------------------------------------------- */
function initLangue() {
  const saved = storage.getItem(KEY_LANG);
  appliquerLangue(saved === 'en' ? 'en' : 'fr');

  const btn = $('#lang-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      appliquerLangue(state.lang === 'fr' ? 'en' : 'fr');
    });
  }
}

function appliquerLangue(lang) {
  const dict = I18N_TRANSLATIONS[lang];
  if (!dict) return;

  state.lang = lang;
  storage.setItem(KEY_LANG, lang);
  document.documentElement.setAttribute('lang', lang);

  if (dict.page_title) document.title = dict.page_title;

  // Textes
  $$('[data-i18n]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n')];
    if (!value) return; // pas de clé : on garde le français du HTML
    if (value.indexOf('<') !== -1) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  // Placeholders
  $$('[data-i18n-placeholder]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-placeholder')];
    if (value) el.setAttribute('placeholder', value);
  });

  // Attributs traduits : libellés d'accessibilité et texte alternatif
  $$('[data-i18n-aria]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-aria')];
    if (value) el.setAttribute('aria-label', value);
  });
  $$('[data-i18n-alt]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-alt')];
    if (value) el.setAttribute('alt', value);
  });

  // Pastilles FR / EN
  const fr = $('#lang-fr');
  const en = $('#lang-en');
  if (fr) fr.classList.toggle('is-on', lang === 'fr');
  if (en) en.classList.toggle('is-on', lang === 'en');

  // Le contenu généré doit suivre la langue
  rendreCompetences();
  rendreOnglets();
  rendreProjets();
  rendreLabo();
  majCompteur();
  majLibellesOutils();
  placerEncre();
}

/* ----------------------------------------------------------------------------
   03. THÈME
   ---------------------------------------------------------------------------- */
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const couleur = $('#theme-color');
  if (couleur) couleur.content = theme === 'dark' ? '#0B0C0B' : '#FFFFFF';
  majLibellesOutils();
}

function initTheme() {
  const systeme = matchMedia('(prefers-color-scheme: dark)');
  const saved = storage.getItem(KEY_THEME);
  appliquerTheme(saved === 'dark' || saved === 'light' ? saved : (systeme.matches ? 'dark' : 'light'));
  const btn = $('#theme-toggle');
  if (btn) btn.addEventListener('click', () => {
    const suivant = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    storage.setItem(KEY_THEME, suivant);
    appliquerTheme(suivant);
  });
  systeme.addEventListener('change', (event) => {
    if (!storage.getItem(KEY_THEME)) appliquerTheme(event.matches ? 'dark' : 'light');
  });
}

function majLibellesOutils() {
  const labels = [
    ['#theme-toggle', document.documentElement.dataset.theme === 'dark' ? 'theme_light' : 'theme_dark'],
    ['#nav-toggle', $('#nav')?.classList.contains('is-open') ? 'nav_close' : 'nav_open'],
    ['#back-top', 'back_top'], ['#btn-copy-email', 'copy_email'],
    ['#project-search', 'search_label']
  ];
  labels.forEach(([selector, key]) => {
    const el = $(selector);
    if (el) { el.setAttribute('aria-label', t(key)); el.title = t(key); }
  });
  $$('.modal__x').forEach((el) => el.setAttribute('aria-label', t('modal_close')));
  const themeBtn = $('#theme-toggle');
  if (themeBtn) themeBtn.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
}

function initFond() {
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const precis = matchMedia('(hover: hover) and (pointer: fine)');
  const fond = $('#ambient');

  const anime = () => document.documentElement.dataset.motion === 'on';

  // Le fond tourne en permanence. Seule la préférence système d'accessibilité
  // peut le mettre en pause : ce n'est pas un réglage du site.
  const appliquer = () => {
    document.documentElement.dataset.motion = reduit.matches ? 'off' : 'on';
  };
  appliquer();
  reduit.addEventListener('change', appliquer);

  if (!fond) return;

  // Le halo suit le curseur, les aurores glissent avec le défilement.
  // Un seul requestAnimationFrame en attente, jamais deux : rien ne s'empile.
  let curseurX = window.innerWidth * .5;
  let curseurY = window.innerHeight * .3;
  let frame = 0;

  const poser = () => {
    frame = 0;
    if (!anime()) return;
    fond.style.setProperty('--mx', curseurX.toFixed(0) + 'px');
    fond.style.setProperty('--my', curseurY.toFixed(0) + 'px');
    document.documentElement.style.setProperty('--scroll', String(Math.round(window.scrollY)));

    // Écart au centre, ramené entre -1 et 1 : le hero s'en sert pour respirer
    // de quelques pixels. C'est ce qui donne du relief sans rien remuer.
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    document.documentElement.style.setProperty('--dx', ((curseurX - cx) / (cx || 1)).toFixed(3));
    document.documentElement.style.setProperty('--dy', ((curseurY - cy) / (cy || 1)).toFixed(3));
  };
  const planifier = () => { if (!frame) frame = requestAnimationFrame(poser); };

  poser();

  if (precis.matches) {
    window.addEventListener('pointermove', (event) => {
      if (!anime()) return;
      curseurX = event.clientX;
      curseurY = event.clientY;
      planifier();
    }, { passive: true });
  }

  window.addEventListener('scroll', planifier, { passive: true });
  window.addEventListener('resize', planifier);
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-page-hidden', document.hidden);
  });
}

/* ----------------------------------------------------------------------------
   03 bis. APPARITIONS ET COMPTEURS
   Les blocs marqués data-reveal entrent une seule fois, avec un léger décalage.
   Les chiffres du hero comptent jusqu'à leur valeur réelle quand ils arrivent
   à l'écran — pas de statistique inventée, seulement une mise en scène.
   ---------------------------------------------------------------------------- */
function initReveal() {
  const blocs = $$('[data-reveal]');
  if (!blocs.length) return;

  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduit.matches || !('IntersectionObserver' in window)) {
    blocs.forEach((bloc) => bloc.classList.add('is-in'));
    return;
  }

  blocs.forEach((bloc, i) => bloc.style.setProperty('--i', String(i % 4)));

  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      entree.target.classList.add('is-in');
      observateur.unobserve(entree.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });

  blocs.forEach((bloc) => observateur.observe(bloc));
}

function initCompteurs() {
  const chiffres = $$('[data-count]');
  if (!chiffres.length || !('IntersectionObserver' in window)) return;

  const reduit = matchMedia('(prefers-reduced-motion: reduce)');

  const compter = (el) => {
    const cible = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduit.matches) { el.textContent = String(cible); return; }
    const debut = performance.now();
    const duree = 900;
    const pas = (maintenant) => {
      const avance = Math.min(1, (maintenant - debut) / duree);
      // Courbe de sortie : rapide au début, douce à la fin.
      const valeur = Math.round(cible * (1 - Math.pow(1 - avance, 3)));
      el.textContent = String(valeur);
      if (avance < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };

  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      compter(entree.target);
      observateur.unobserve(entree.target);
    });
  }, { threshold: .5 });

  chiffres.forEach((el) => observateur.observe(el));
}



/* ----------------------------------------------------------------------------
   04. NAVIGATION
   ---------------------------------------------------------------------------- */
/* L'indicateur magnétique : on mesure la position réelle du lien, on ne
   l'estime pas. Il suit le lien actif, et le survol le déplace avant de revenir. */
function placerEncre(cible) {
  const encre = $('#nav-ink');
  const nav = $('#nav');
  if (!encre || !nav) return;
  const lien = cible || $('.nav__link.is-active') || $('.nav__link');
  if (!lien) return;
  const nr = nav.getBoundingClientRect();
  const cr = lien.getBoundingClientRect();
  encre.style.width = Math.round(cr.width) + 'px';
  encre.style.transform = 'translateX(' + Math.round(cr.left - nr.left) + 'px)';
  encre.style.opacity = '1';
}

/* Compteur de section : « 03 / 05 ». Il ne dit rien de plus que la position
   dans la page, mais il donne au panneau son air d'instrument de mesure. */
function majCompteurNav(index, total) {
  const el = $('#nav-count');
  if (!el || index < 0) return;
  el.innerHTML = '<b>' + String(index + 1).padStart(2, '0') + '</b> / ' + String(total).padStart(2, '0');
}

function initNav() {
  const toggle = $('#nav-toggle');
  const nav = $('#nav');
  const liens = $$('.nav__link');

  if (toggle && nav) {
    const desktop = matchMedia('(min-width: 1120px)');
    const afficher = (ouvert) => {
      nav.classList.toggle('is-open', ouvert && !desktop.matches);
      toggle.setAttribute('aria-expanded', String(ouvert && !desktop.matches));
      nav.inert = !desktop.matches && !ouvert;
      majLibellesOutils();
    };
    afficher(false);
    toggle.addEventListener('click', () => afficher(!nav.classList.contains('is-open')));
    liens.forEach((lien) => lien.addEventListener('click', () => {
      afficher(false);
      // Après fermeture, placer le focus sur la section choisie (pas dans le menu masqué).
      if (!desktop.matches) {
        const section = $(lien.getAttribute('href'));
        if (section) { section.tabIndex = -1; section.focus({ preventScroll: true }); }
      }
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        afficher(false); toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) afficher(false);
    });
    desktop.addEventListener('change', () => afficher(false));
  }

  // Aperçu au survol : l'indicateur glisse vers le lien visé, puis revient.
  const liste = $('.nav__list');
  liens.forEach((lien) => {
    lien.addEventListener('mouseenter', () => placerEncre(lien));
  });
  if (liste) liste.addEventListener('mouseleave', () => placerEncre());

  // Le panneau se contracte dès qu'on quitte le haut de la page.
  const barre = $('#topbar');
  let compact = false;
  const majCompact = () => {
    const doit = window.scrollY > 72;
    if (doit === compact) return;
    compact = doit;
    if (barre) barre.classList.toggle('is-compact', doit);
  };
  window.addEventListener('scroll', majCompact, { passive: true });
  majCompact();

  window.addEventListener('resize', () => placerEncre());

  // Lien actif pendant le défilement
  const sections = $$('main section[id]');
  if (!('IntersectionObserver' in window) || sections.length === 0) return;

  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      const id = entree.target.id;
      liens.forEach((lien) => {
        const actif = lien.getAttribute('href') === '#' + id;
        lien.classList.toggle('is-active', actif);
        if (actif) lien.setAttribute('aria-current', 'location');
        else lien.removeAttribute('aria-current');
      });
      placerEncre();
      majCompteurNav(sections.indexOf(entree.target), sections.length);
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach((s) => observateur.observe(s));
}

/* ----------------------------------------------------------------------------
   05. BARRE DE PROGRESSION
   ---------------------------------------------------------------------------- */
function initProgress() {
  const barre = $('#progress');
  if (!barre) return;

  const maj = () => {
    const hauteur = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = hauteur > 0 ? (window.scrollY / hauteur) * 100 : 0;
    barre.style.width = Math.min(100, Math.max(0, ratio)) + '%';
    const retour = $('#back-top');
    if (retour) retour.classList.toggle('is-visible', window.scrollY > 480);
  };

  window.addEventListener('scroll', maj, { passive: true });
  window.addEventListener('resize', maj);
  maj();
}

/* ----------------------------------------------------------------------------
   06. COMPÉTENCES
   Les domaines viennent de COMPETENCES_DATA (js/competences-data.js), comme les
   projets viennent de PROJETS_DATA. Une seule source, deux langues.
   ---------------------------------------------------------------------------- */

/** Libellé d'un niveau (1 à 4) dans la langue courante. */
function niveauLabel(n) {
  const lvl = NIVEAUX.find((x) => x.n === n);
  if (!lvl) return '';
  return state.lang === 'en' ? lvl.en : lvl.fr;
}

/** Libellé d'un contexte d'usage : cours, travail ou projet personnel. */
function contexteLabel(id) {
  const ctx = CONTEXTES.find((x) => x.id === id);
  if (!ctx) return '';
  return state.lang === 'en' ? ctx.en : ctx.fr;
}

/** Jauge de niveau : quatre segments, pleins jusqu'au niveau atteint.
 *  Ce n'est pas un pourcentage : c'est une échelle de quatre crans. */
function jauge(niveau) {
  let html = '<span class="meter" aria-hidden="true">';
  for (let i = 1; i <= 4; i += 1) html += '<i' + (i <= niveau ? ' class="on"' : '') + '></i>';
  return html + '</span>';
}

function rendreCompetences() {
  const conteneur = $('#competences-list');
  if (!conteneur) return;

  const legende = '<p class="skills__legend">' +
    '<span class="skills__legend-lbl">' + esc(t('legend_ctx')) + '</span>' +
    CONTEXTES.map((c) => '<span class="ctx' + (c.id === 'travail' ? ' ctx--travail' : '') + '">' +
      esc(state.lang === 'en' ? c.en : c.fr) + '</span>').join('') +
    '</p>';

  conteneur.innerHTML = legende + COMPETENCES_DATA.map((domaine, i) => {
    const titre = state.lang === 'en' ? domaine.en : domaine.fr;
    const desc = state.lang === 'en' ? domaine.desc_en : domaine.desc_fr;

    const items = domaine.items.map((item) => {
      const nom = state.lang === 'en' ? item.en : item.fr;
      const classe = 'ctx' + (item.ctx === 'travail' ? ' ctx--travail' : '');
      return '<li class="skill">' +
        '<span class="skill__name">' + esc(nom) + '</span>' +
        '<span class="skill__right">' +
          '<span class="' + classe + '">' + esc(contexteLabel(item.ctx)) + '</span>' +
          jauge(item.niveau) +
        '</span>' +
      '</li>';
    }).join('');

    return '<article class="pole">' +
      '<header class="pole__head">' +
        '<span class="pole__n" aria-hidden="true">P.0' + (i + 1) + '</span>' +
        '<h3 class="pole__title">' + esc(titre) + '</h3>' +
      '</header>' +
      '<div class="pole__side">' +
        '<span class="pole__lvl">' + jauge(domaine.niveau) +
          '<span class="pole__lvl-txt">' + esc(niveauLabel(domaine.niveau)) + '</span></span>' +
        '<p class="pole__desc">' + esc(desc) + '</p>' +
      '</div>' +
      '<ul class="pole__items">' + items + '</ul>' +
    '</article>';
  }).join('');
}

/* ----------------------------------------------------------------------------
   07. PROJETS
   ---------------------------------------------------------------------------- */
function projetsVisibles() {
  const q = state.query.trim().toLowerCase();

  return PROJETS_DATA.filter((p) => {
    if (state.cat !== 'all' && p.cat !== state.cat) return false;
    if (!q) return true;
    const texte = [
      state.lang === 'en' ? p.titre_en : p.titre_fr,
      state.lang === 'en' ? p.desc_en : p.desc_fr,
      p.tech.join(' ')
    ].join(' ').toLowerCase();
    return texte.indexOf(q) !== -1;
  });
}

function libelleCategorie(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return '';
  return state.lang === 'en' ? cat.en : cat.fr;
}

function rendreOnglets() {
  const conteneur = $('#project-tabs');
  if (!conteneur) return;
  const actifAvant = document.activeElement;
  const catFocus = actifAvant && actifAvant.classList.contains('tab')
    ? actifAvant.getAttribute('data-cat') : null;

  const presentes = new Set(PROJETS_DATA.map((p) => p.cat));
  const utiles = CATEGORIES.filter((c) => c.id === 'all' || presentes.has(c.id));

  conteneur.innerHTML = utiles.map((cat) => {
    const total = cat.id === 'all'
      ? PROJETS_DATA.length
      : PROJETS_DATA.filter((p) => p.cat === cat.id).length;

    const actif = state.cat === cat.id ? ' is-active' : '';
    const label = state.lang === 'en' ? cat.en : cat.fr;

    return '<button type="button" class="tab' + actif + '" aria-pressed="' + (state.cat === cat.id) + '" data-cat="' + cat.id + '">' +
      '<span>' + esc(label) + '</span>' +
      '<span class="tab__n">' + total + '</span>' +
      '</button>';
  }).join('');

  $$('.tab', conteneur).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cat = btn.getAttribute('data-cat');
      rendreOnglets();
      rendreProjets();
    });
  });
}

function rendreProjets() {
  const liste = $('#projects-list');
  const vide = $('#no-results');
  if (!liste) return;

  const projets = projetsVisibles();

  liste.innerHTML = projets.map((p, i) => {
    const titre = state.lang === 'en' ? p.titre_en : p.titre_fr;
    const desc = state.lang === 'en' ? p.desc_en : p.desc_fr;
    const num = String(i + 1).padStart(2, '0');

    const tags = p.tech
      .map((tech) => '<span class="tag">' + esc(tech) + '</span>')
      .join('');

    return '' +
      '<article class="proj" data-id="' + esc(p.id) + '">' +
        '<h3 class="proj__h">' +
          '<button type="button" class="proj__head" aria-expanded="false" aria-controls="panel-' + esc(p.id) + '">' +
            '<span class="proj__n">' + num + '</span>' +
            '<span class="proj__title">' + esc(titre) + '</span>' +
            '<span class="proj__cat">' + esc(libelleCategorie(p.cat)) + '</span>' +
            '<span class="proj__year">' + esc(p.annee || '') + '</span>' +
            '<span class="proj__chev" aria-hidden="true"></span>' +
          '</button>' +
        '</h3>' +
        '<p class="proj__line">' + esc(desc) + '</p>' +
        '<div class="proj__panel" id="panel-' + esc(p.id) + '">' +
          '<p class="proj__status">' + esc(state.lang === 'en' ? p.statut_en : p.statut_fr) + '</p>' +
          '<div class="proj__meta">' + tags + '</div>' +
        '</div>' +
        '<div class="proj__actions">' + actionsProjet(p) + '</div>' +
      '</article>';
  }).join('');

  // Accordéon : chaque ligne s'ouvre indépendamment
  $$('.proj__head', liste).forEach((btn) => {
    btn.addEventListener('click', () => {
      const carte = btn.closest('.proj');
      const ouvert = carte.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(ouvert));
    });
  });

  // Boutons qui ouvrent une modale
  $$('[data-action="details"]', liste).forEach((btn) => {
    btn.addEventListener('click', () => {
      const projet = PROJETS_DATA.find((p) => p.id === btn.getAttribute('data-id'));
      if (projet) ouvrirDetails(projet);
    });
  });

  $$('[data-action="benchmark"]', liste).forEach((btn) => {
    btn.addEventListener('click', () => ouvrirModale('hud-modal'));
  });

  if (vide) vide.classList.toggle('hidden', projets.length > 0);
  const compteur = $('#results-count');
  if (compteur) compteur.textContent = t('results_count')
    .replace('{n}', projets.length).replace('{total}', PROJETS_DATA.length);
}

/** Vignettes décoratives, pas de captures prétendument prises des jeux. */
function visuelDemo(id) {
  if (id === 'calculatrice') {
    return '<div class="mini-calc"><span class="mini-calc__screen">24 × 3</span><div class="mini-calc__keys">' +
      '<i></i>'.repeat(12) + '</div></div>';
  }
  if (id === 'snake') {
    return '<div class="mini-snake"><span class="mini-snake__body"></span><span class="mini-snake__food"></span></div>';
  }
  const moitie = '<span class="mini-domino__half">' + '<i></i>'.repeat(4) + '</span>';
  return '<div class="mini-dominos">' + ('<div class="mini-domino">' + moitie + moitie + '</div>').repeat(2) + '</div>';
}

function rendreLabo() {
  const liste = $('#featured-projects');
  if (!liste) return;
  const demos = ['calculatrice', 'snake', 'dominos'].map((id) => PROJETS_DATA.find((p) => p.id === id)).filter(Boolean);
  liste.innerHTML = demos.map((p, index) => {
    const titre = state.lang === 'en' ? p.titre_en : p.titre_fr;
    return '<article class="lab-card">' +
      '<div class="lab-card__visual" aria-hidden="true"><span class="lab-card__number">EXP. 0' + (index + 1) + '</span>' + visuelDemo(p.id) + '</div>' +
      '<div class="lab-card__body"><h4 class="lab-card__title">' + esc(titre) + '</h4>' +
      '<p class="lab-card__desc">' + esc(t('lab_' + p.id)) + '</p>' +
      '<a class="lab-card__link" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t('p_demo') + ' : ' + titre + ' — ' + t('new_tab')) + '">' +
      '<span>' + esc(t('p_demo')) + '</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></a></div></article>';
  }).join('');
  const projets = $('#fact-projects');
  const jouables = $('#fact-demos');
  const domaines = $('#fact-domains');
  // data-count reste synchronisé : le compteur animé vise la bonne valeur.
  if (projets) { projets.textContent = PROJETS_DATA.length; projets.setAttribute('data-count', PROJETS_DATA.length); }
  if (jouables) { const n = PROJETS_DATA.filter((p) => p.demo).length; jouables.textContent = n; jouables.setAttribute('data-count', n); }
  if (domaines) { const n = COMPETENCES_DATA.length; domaines.textContent = n; domaines.setAttribute('data-count', n); }
}

function actionsProjet(p) {
  const source = p.github
    ? '<a class="btn btn--ghost btn--sm" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">' +
        '<span>' + esc(t('p_source')) + '</span>' +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>' +
      '</a>'
    : '<span class="tag">' + esc(t('p_soon')) + '</span>';

  let principal = '';

  if (p.action === 'benchmark') {
    principal = '<button type="button" class="btn btn--solid btn--sm" data-action="benchmark">' +
      '<span>' + esc(t('p_run')) + '</span></button>';
  } else if (p.action === 'details') {
    principal = '<button type="button" class="btn btn--solid btn--sm" data-action="details" data-id="' + esc(p.id) + '">' +
      '<span>' + esc(t('p_details')) + '</span></button>';
  } else if (p.demo) {
    principal = '<a class="btn btn--solid btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' +
      '<span>' + esc(t('p_demo')) + '</span>' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
      '</a>';
  } else if (p.lien) {
    const label = state.lang === 'en' ? (p.lienLabel_en || 'View') : (p.lienLabel_fr || 'Voir');
    principal = '<a class="btn btn--solid btn--sm" href="' + esc(p.lien) + '" target="_blank" rel="noopener noreferrer">' +
      '<span>' + esc(label) + '</span></a>';
  }

  return principal + source;
}

function initProjets() {
  rendreOnglets();
  rendreProjets();

  const recherche = $('#project-search');
  if (recherche) {
    recherche.addEventListener('input', (e) => {
      state.query = e.target.value;
      rendreProjets();
    });
  }

  const reset = $('#reset-filters');
  if (reset) {
    reset.addEventListener('click', () => {
      state.cat = 'all';
      state.query = '';
      if (recherche) recherche.value = '';
      rendreOnglets();
      rendreProjets();
    });
  }
}

/* ----------------------------------------------------------------------------
   08. FORMULAIRE DE CONTACT
   Le site est statique : il n'y a pas de serveur pour poster un message. L'envoi
   passe donc par Web3Forms (clé dans js/contact-config.js), qui reçoit le POST
   et réexpédie le contenu à l'adresse du portfolio.

   Trois issues, toutes explicites :
     - envoyé            → confirmation nominative, formulaire vidé
     - service en échec  → le texte est conservé, lien courriel déjà rempli
     - clé absente       → même repli, avec un message qui ne ment pas
   ---------------------------------------------------------------------------- */
function initFormulaire() {
  const form = $('#contact-form');
  if (!form) return;

  const nom = $('#nom');
  const email = $('#email');
  const sujet = $('#sujet');
  const message = $('#message');
  const piege = $('#site-web');
  const retour = $('#form-feedback');
  const bouton = $('#submit-btn');
  const libelle = $('#submit-label');

  // La configuration vit dans un fichier séparé. Si elle manque, le formulaire
  // continue de fonctionner en mode « courriel pré-rempli » plutôt que de
  // planter sur une référence indéfinie.
  const conf = (typeof CONTACT_CONFIG !== 'undefined') ? CONTACT_CONFIG : {};
  const CLE = (conf.accessKey || '').trim();
  const ENDPOINT = conf.endpoint || 'https://api.web3forms.com/submit';
  const DEST = conf.destinataire || 'ademsouagui13@gmail.com';
  const DELAI = conf.delai || 18000;
  const MAX = conf.limites || { nom: 80, email: 120, sujet: 120, message: 2000 };

  const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  let envoiEnCours = false;

  restaurerBrouillon();

  nom.addEventListener('input', () => { validerNom(); brouillon(); });
  email.addEventListener('input', () => { validerEmail(); brouillon(); });
  sujet.addEventListener('input', brouillon);
  message.addEventListener('input', () => {
    validerMessage();
    brouillon();
    majCompteur();
  });

  function marquer(champ, idErreur, messageErreur) {
    const el = $('#' + idErreur);
    if (messageErreur) {
      champ.classList.add('is-invalid');
      champ.classList.remove('is-valid');
      champ.setAttribute('aria-invalid', 'true');
      if (el) el.textContent = messageErreur;
      return false;
    }
    champ.classList.remove('is-invalid');
    champ.classList.add('is-valid');
    champ.removeAttribute('aria-invalid');
    if (el) el.textContent = '';
    return true;
  }

  function validerNom() {
    const v = nom.value.trim();
    if (v.length < 2) return marquer(nom, 'nom-error', t('form_err_name'));
    if (v.length > MAX.nom) return marquer(nom, 'nom-error', t('form_err_long'));
    return marquer(nom, 'nom-error', '');
  }

  function validerEmail() {
    const v = email.value.trim();
    if (!RE_EMAIL.test(v)) return marquer(email, 'email-error', t('form_err_email'));
    if (v.length > MAX.email) return marquer(email, 'email-error', t('form_err_long'));
    return marquer(email, 'email-error', '');
  }

  function validerMessage() {
    const v = message.value.trim();
    if (v.length < 10) return marquer(message, 'message-error', t('form_err_message'));
    if (v.length > MAX.message) return marquer(message, 'message-error', t('form_err_long'));
    return marquer(message, 'message-error', '');
  }

  function afficherRetour(html, type) {
    if (!retour) return;
    retour.innerHTML = html;
    retour.className = 'feedback is-on' + (type === 'error' ? ' is-error' : '');
  }

  function brouillon() {
    try {
      storage.setItem(KEY_DRAFT, JSON.stringify({
        nom: nom.value, email: email.value, sujet: sujet.value, message: message.value
      }));
    } catch (e) { /* stockage indisponible : le brouillon est un confort */ }
  }

  function restaurerBrouillon() {
    try {
      const brut = storage.getItem(KEY_DRAFT);
      if (!brut) return;
      const d = JSON.parse(brut);
      if (d.nom) nom.value = d.nom;
      if (d.email) email.value = d.email;
      if (d.sujet) sujet.value = d.sujet;
      if (d.message) message.value = d.message;
      majCompteur();
    } catch (e) { /* brouillon illisible : on ignore */ }
  }

  /** Verrouille l'interface pendant l'aller-retour réseau. */
  function occuper(actif) {
    envoiEnCours = actif;
    form.setAttribute('aria-busy', actif ? 'true' : 'false');
    if (bouton) bouton.disabled = actif;
    if (libelle) libelle.textContent = actif ? t('form_sending') : t('form_send');
    form.classList.toggle('is-busy', actif);
  }

  /** Construit le lien de secours : un courriel déjà écrit, jamais une page vide. */
  function lienSecours(d) {
    const corps =
      'Nom : ' + d.nom + '\n' +
      'Courriel : ' + d.email + '\n' +
      'Sujet : ' + (d.sujet || '—') + '\n\n' +
      d.message;
    return 'mailto:' + DEST +
      '?subject=' + encodeURIComponent(d.sujet || 'Message depuis le portfolio') +
      '&body=' + encodeURIComponent(corps);
  }

  /** POST vers Web3Forms. Renvoie { ok } ou { ok:false, raison }.
   *
   *  Le corps doit être un FormData, pas du JSON. Avec `Content-Type:
   *  application/json`, le navigateur envoie d'abord une requête OPTIONS
   *  (preflight) que Web3Forms rejette — le formulaire échouait en « réseau
   *  coupé » alors que le service répondait très bien. En multipart, l'envoi
   *  est une requête simple : pas de preflight, donc pas de blocage.
   *  Et surtout : ne pas fixer Content-Type soi-même, le navigateur doit
   *  ajouter la frontière lui-même. */
  async function poster(d) {
    const controleur = new AbortController();
    const minuteur = setTimeout(() => controleur.abort(), DELAI);

    const corps = new FormData();
    corps.append('access_key', CLE);
    corps.append('subject', 'Portfolio — ' + (d.sujet || 'Nouveau message'));
    corps.append('from_name', d.nom);
    corps.append('name', d.nom);
    corps.append('email', d.email);
    corps.append('replyto', d.email);
    corps.append('message', d.message);
    // Deux pièges : celui de Web3Forms, et le nôtre plus haut.
    corps.append('botcheck', '');

    try {
      const reponse = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        signal: controleur.signal,
        body: corps
      });

      let data = null;
      try { data = await reponse.json(); } catch (err) { data = null; }

      // Web3Forms répond 200 avec { success: true }. Une erreur applicative
      // (clé invalide, domaine non autorisé, quota) arrive aussi en JSON.
      if (reponse.ok && data && data.success === true) return { ok: true };
      return { ok: false, raison: (data && data.message) || ('HTTP ' + reponse.status) };
    } catch (err) {
      return { ok: false, raison: err && err.name === 'AbortError' ? 'delai' : 'reseau' };
    } finally {
      clearTimeout(minuteur);
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (envoiEnCours) return;

    // Piège à robots : on fait comme si l'envoi avait réussi, sans rien
    // transmettre. Un bot ne sait pas qu'il vient d'être ignoré.
    if (piege && piege.value.trim()) {
      form.reset();
      storage.removeItem(KEY_DRAFT);
      majCompteur();
      afficherRetour(esc(t('form_ok_bot')), 'success');
      return;
    }

    const okNom = validerNom();
    const okEmail = validerEmail();
    const okMessage = validerMessage();

    if (!(okNom && okEmail && okMessage)) {
      afficherRetour(esc(t('form_err_general')), 'error');
      const premier = form.querySelector('.is-invalid');
      if (premier) premier.focus();
      return;
    }

    const donnees = {
      nom: nom.value.trim(),
      email: email.value.trim(),
      sujet: sujet.value.trim(),
      message: message.value.trim()
    };

    // Deux cas où l'appel au service ne peut pas aboutir : pas de clé, ou page
    // ouverte depuis le disque. Dans le second, le navigateur bloque la requête
    // (origine `null`) — inutile de la lancer pour afficher un échec réseau qui
    // n'en est pas un.
    const depuisFichier = location.protocol === 'file:';
    if (!CLE || depuisFichier) {
      afficherRetour(
        esc(depuisFichier ? t('form_local') : t('form_no_key')) + ' <a href="' + lienSecours(donnees) + '" class="feedback__link">' +
        esc(t('form_fail_link')) + '</a>',
        'error'
      );
      return;
    }

    occuper(true);
    const resultat = await poster(donnees);
    occuper(false);

    if (resultat.ok) {
      const texte = t('form_ok')
        .replace('{nom}', '<strong>' + esc(donnees.nom) + '</strong>')
        .replace('{email}', '<em>' + esc(donnees.email) + '</em>');
      afficherRetour(texte, 'success');

      form.reset();
      storage.removeItem(KEY_DRAFT);
      [nom, email, message].forEach((c) => c.classList.remove('is-valid', 'is-invalid'));
      majCompteur();
      return;
    }

    // Échec : on ne prétend pas le contraire, et surtout on ne perd pas le texte.
    const motif = resultat.raison === 'delai' ? t('form_err_timeout')
      : resultat.raison === 'reseau' ? t('form_err_network')
      : t('form_err_server');

    afficherRetour(
      esc(motif) + ' ' + esc(t('form_fail')) + ' <a href="' + lienSecours(donnees) +
      '" class="feedback__link">' + esc(t('form_fail_link')) + '</a>',
      'error'
    );
  });
}

/* ----------------------------------------------------------------------------
   09. MODALES
   ---------------------------------------------------------------------------- */
let dernierFocus = null;

function ouvrirModale(id) {
  const modale = document.getElementById(id);
  if (!modale) return;

  dernierFocus = document.activeElement;
  modale.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const premier = modale.querySelector('button, a[href], input, [tabindex]:not([tabindex="-1"])');
  if (premier) premier.focus();
}

function fermerModale(id) {
  const modale = document.getElementById(id);
  if (!modale) return;

  modale.classList.add('hidden');
  document.body.style.overflow = '';

  if (dernierFocus && typeof dernierFocus.focus === 'function') dernierFocus.focus();
  dernierFocus = null;
}

function initModales() {
  // Fermeture : fond, croix, bouton du bas
  document.addEventListener('click', (e) => {
    const cible = e.target.closest('[data-close]');
    if (cible) fermerModale(cible.getAttribute('data-close'));
  });

  // Échap
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.modal:not(.hidden)').forEach((m) => fermerModale(m.id));
  });

  // Piège à focus : la tabulation reste dans la modale ouverte
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const modale = $('.modal:not(.hidden)');
    if (!modale) return;

    const focusables = $$('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])', modale);
    if (focusables.length === 0) return;

    const premier = focusables[0];
    const dernier = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === premier) {
      e.preventDefault();
      dernier.focus();
    } else if (!e.shiftKey && document.activeElement === dernier) {
      e.preventDefault();
      premier.focus();
    }
  });

  initDiagnostic();
}

function ouvrirDetails(p) {
  const d = p.details || {};
  const en = state.lang === 'en';

  $('#details-category').textContent = libelleCategorie(p.cat);
  $('#details-title').textContent = en ? p.titre_en : p.titre_fr;
  $('#details-sub').textContent = en ? (d.sub_en || '') : (d.sub_fr || '');
  $('#details-status').textContent = en ? (d.status_en || p.statut_en || '') : (d.status_fr || p.statut_fr || '');

  $('#details-concept-h').textContent = t('details_concept');
  $('#details-arch-h').textContent = t('details_arch');
  $('#details-progress-h').textContent = t('details_progress');

  $('#details-concept-p').textContent = en ? (d.concept_en || '') : (d.concept_fr || '');
  $('#details-arch-p').textContent = en ? (d.arch_en || '') : (d.arch_fr || '');
  $('#details-progress-p').textContent = en ? (d.progress_en || '') : (d.progress_fr || '');

  const lien = $('#details-github');
  if (lien) lien.href = p.github || 'https://github.com/ademsouagui13-cyber';

  ouvrirModale('project-details-modal');
}

/* --- Diagnostic matériel -------------------------------------------------- */
function initDiagnostic() {
  const bouton = $('#btn-start-full-scan');
  if (!bouton) return;

  const libelle = $('#scan-btn-text');
  const barre = $('#scan-progress-bar');
  const statut = $('#scan-status-text');
  const jauge = $('#gauge-circle');
  const pourcentage = $('#gauge-percentage');
  const canvas = $('#fps-canvas-preview');

  const carteGpu = $('#card-gpu');
  const carteCpu = $('#card-cpu');
  const carteFps = $('#card-dom');
  const carteRes = $('#card-security');

  let rafId = null;

  function stressCpu() {
    const t0 = performance.now();
    let premiers = 0;
    for (let n = 2; n < 35000; n++) {
      let estPremier = true;
      const limite = Math.sqrt(n);
      for (let d = 2; d <= limite; d++) {
        if (n % d === 0) { estPremier = false; break; }
      }
      if (estPremier) premiers++;
    }
    const duree = Math.max(1, performance.now() - t0);
    return { premiers, ms: Math.round(duree * 10) / 10 };
  }

  bouton.addEventListener('click', () => {
    const en = state.lang === 'en';
    bouton.disabled = true;
    if (libelle) libelle.textContent = t('modal_running');
    if (barre) barre.style.width = '12%';
    if (statut) statut.textContent = t('modal_step_gpu');
    if (jauge) jauge.style.strokeDashoffset = '264';
    if (pourcentage) pourcentage.textContent = '...';

    setTimeout(() => {
      // 1 — GPU
      let gpu = en ? 'Standard hardware accelerator' : 'Accélérateur matériel standard';
      let webgl = false;
      try {
        const test = document.createElement('canvas');
        const gl = test.getContext('webgl') || test.getContext('experimental-webgl');
        if (gl) {
          webgl = true;
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          if (ext) {
            const nom = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
            if (nom) gpu = nom.replace(/angle \(/i, '').replace(/\)/g, '');
          }
        }
      } catch (err) { /* WebGL indisponible */ }

      if (carteGpu) {
        carteGpu.classList.add('is-done');
        $('#res-gpu').textContent = gpu.length > 34 ? gpu.slice(0, 34) + '…' : gpu;
        $('#meta-gpu').textContent = window.screen.width + '×' + window.screen.height +
          ' · DPR ' + (window.devicePixelRatio || 1).toFixed(1);
      }

      if (barre) barre.style.width = '44%';
      if (statut) statut.textContent = t('modal_step_cpu');

      setTimeout(() => {
        // 2 — CPU
        const bench = stressCpu();
        const coeurs = navigator.hardwareConcurrency || 4;

        if (carteCpu) {
          carteCpu.classList.add('is-done');
          $('#res-cpu').textContent = coeurs + (en ? ' logical cores' : ' cœurs logiques');
          $('#meta-cpu').textContent = bench.ms + ' ms · ' + bench.premiers + (en ? ' primes' : ' premiers');
        }

        if (barre) barre.style.width = '70%';
        if (statut) statut.textContent = t('modal_step_fps');

        // 3 — FPS
        const ctx = canvas ? canvas.getContext('2d') : null;
        const mesures = [];
        const debut = performance.now();
        let dernier = debut;

        function image(maintenant) {
          const dt = maintenant - dernier;
          dernier = maintenant;
          if (dt > 0 && dt < 200) mesures.push(dt);

          if (ctx && canvas) {
            const w = canvas.width;
            const h = canvas.height;
            ctx.fillStyle = getComputedStyle(document.documentElement)
              .getPropertyValue('--paper-2').trim() || '#ECE9E1';
            ctx.fillRect(0, 0, w, h);

            const largeur = Math.max(3, Math.floor(w / 60));
            const recentes = mesures.slice(-55);
            recentes.forEach((ms, i) => {
              const fps = Math.min(144, 1000 / ms);
              const hauteur = Math.max(4, Math.min(h - 6, (fps / 120) * (h - 6)));
              ctx.fillStyle = fps >= 50 ? '#14743F' : (fps >= 30 ? '#B45309' : '#B3261E');
              ctx.fillRect(i * (largeur + 2) + 4, h - hauteur - 3, largeur, hauteur);
            });
          }

          if (maintenant - debut < 1100) {
            rafId = requestAnimationFrame(image);
            return;
          }

          rafId = null;
          terminer();
        }

        // Conclut la mesure. Appelée normalement par la boucle, ou par le
        // minuteur de secours si requestAnimationFrame ne se déclenche pas
        // (onglet en arrière-plan, navigateur qui limite le rendu).
        let fini = false;
        function terminer() {
          if (fini) return;
          fini = true;

          const moyenne = mesures.length
            ? mesures.reduce((a, b) => a + b, 0) / mesures.length
            : 16.6;
          const fps = Math.max(1, Math.round(1000 / moyenne));

          if (carteFps) {
            carteFps.classList.add('is-done');
            $('#res-dom').textContent = fps + ' FPS';
            $('#meta-dom').textContent = moyenne.toFixed(1) + ' ms / frame';
          }

          // 4 — Réseau, DOM, stockage
          if (barre) barre.style.width = '100%';

          let stockage = false;
          try {
            localStorage.setItem('__probe', 'ok');
            stockage = localStorage.getItem('__probe') === 'ok';
            localStorage.removeItem('__probe');
          } catch (err) { stockage = false; }

          const noeuds = document.getElementsByTagName('*').length;

          if (carteRes) {
            carteRes.classList.add('is-done');
            $('#res-security').textContent = (navigator.onLine ? 'ONLINE' : 'OFFLINE') + ' · ' + noeuds + ' DOM';
            $('#meta-security').textContent = 'localStorage : ' + (stockage ? 'OK' : '—');
          }

          let score = 60;
          if (webgl) score += 10;
          if (stockage) score += 8;
          score += Math.min(12, Math.round((fps / 60) * 12));
          score += bench.ms < 15 ? 10 : (bench.ms < 35 ? 7 : 4);
          score = Math.min(100, score);

          if (jauge) {
            jauge.style.strokeDashoffset = String(264 - (264 * score) / 100);
            jauge.style.stroke = score >= 85 ? '#14743F' : (score >= 65 ? '#B45309' : '#B3261E');
          }
          if (pourcentage) pourcentage.textContent = score + '/100';
          if (statut) statut.textContent = t('modal_done');

          bouton.disabled = false;
          if (libelle) libelle.textContent = t('modal_again');
        }

        rafId = requestAnimationFrame(image);
        setTimeout(terminer, 2600);
      }, 140);
    }, 200);
  });

  // On coupe la mesure si la modale se ferme
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close="hud-modal"]') && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
}

/* ----------------------------------------------------------------------------
   10. PETITS DÉTAILS
   ---------------------------------------------------------------------------- */
function initCopieCourriel() {
  const bouton = $('#btn-copy-email');
  const texte = $('#copy-text');
  if (!bouton) return;

  bouton.addEventListener('click', async () => {
    const courriel = 'ademsouagui13@gmail.com';
    try {
      await navigator.clipboard.writeText(courriel);
      if (texte) {
        texte.textContent = t('copy_ok');
        setTimeout(() => { texte.textContent = t('copy'); }, 1800);
      }
    } catch (err) {
      window.location.href = 'mailto:' + courriel;
    }
  });
}

function initAnnee() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
}

function initHorloge() {
  const el = $('#clock');
  if (!el) return;

  const maj = () => {
    try {
      const parties = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'America/Toronto'
      }).formatToParts(new Date());

      const h = parties.find((p) => p.type === 'hour');
      const m = parties.find((p) => p.type === 'minute');
      el.textContent = h.value + ':' + m.value;
    } catch (err) {
      el.textContent = '';
    }
  };

  maj();
  setInterval(maj, 30000);
}

/* ----------------------------------------------------------------------------
   11. PALETTE DE COMMANDES — Ctrl+K / ⌘K
   Une seule surface pour tout : les sections, chaque projet, chaque action.
   Recherche par sous-séquence (on tape « cfl » et CitéFlux sort), navigation
   entièrement au clavier, et un état vide qui propose des pistes.
   ---------------------------------------------------------------------------- */
const CMD_ICONS = {
  nav: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  project: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h6l2 2h10v10H3z"/></svg>',
  action: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>'
};

let cmdIndex = 0;
let cmdResults = [];
let cmdFocusAvant = null;

/** Message bref en bas de l'écran, pour les actions qui ne quittent pas la page. */
let toastTimer = 0;
function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}

function estDansUnChamp(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

/** Défilement vers une ancre, sans empiler l'historique. */
function allerA(href) {
  const cible = document.querySelector(href);
  if (!cible) return;
  cible.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function basculerTheme() {
  const suivant = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  storage.setItem(KEY_THEME, suivant);
  appliquerTheme(suivant);
  toast(t('cmd_act_theme') + ' — ' + suivant);
}

function basculerMouvement() {
  const off = document.documentElement.dataset.motion === 'off';
  document.documentElement.dataset.motion = off ? 'on' : 'off';
  toast(off ? t('cmd_act_motion_on') : t('cmd_act_motion'));
}

async function copierCourriel() {
  const courriel = 'ademsouagui13@gmail.com';
  try {
    await navigator.clipboard.writeText(courriel);
    toast(t('cmd_act_copy_ok') + ' — ' + courriel);
  } catch (err) {
    window.location.href = 'mailto:' + courriel;
  }
}

function telechargerCV() {
  const lien = document.createElement('a');
  lien.href = 'assets/CV_Adem.pdf';
  lien.download = 'CV_Adem_Souagui.pdf';
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  toast(t('cmd_act_cv'));
}

/** Amène la page sur un projet et ouvre sa fiche. */
function allerProjet(p) {
  const en = state.lang === 'en';
  const titre = en ? p.titre_en : p.titre_fr;

  // Le filtre courant pourrait masquer la carte : on repart de la liste entière.
  state.cat = 'all';
  state.query = '';
  const champ = $('#project-search');
  if (champ) champ.value = '';
  rendreOnglets();
  rendreProjets();

  allerA('#projets');

  const carte = $('.proj[data-id="' + p.id + '"]');
  if (!carte) return;

  setTimeout(() => {
    const tete = $('.proj__head', carte);
    if (tete && tete.getAttribute('aria-expanded') !== 'true') tete.click();
    carte.classList.add('is-flash');
    setTimeout(() => carte.classList.remove('is-flash'), 1400);
  }, 320);

  toast(titre);
}

function construireCommandes() {
  const en = state.lang === 'en';
  const cmds = [];

  [
    ['#accueil', 'nav_home'],
    ['#a-propos', 'nav_about'],
    ['#competences', 'nav_skills'],
    ['#projets', 'nav_projects'],
    ['#contact', 'nav_contact']
  ].forEach(([href, cle]) => {
    cmds.push({
      g: 'nav', icone: 'nav',
      label: t(cle), sub: href.replace('#', ''),
      kw: href + ' ' + t(cle) + ' section',
      run: () => allerA(href)
    });
  });

  PROJETS_DATA.forEach((p) => {
    const titre = en ? p.titre_en : p.titre_fr;
    const cat = libelleCategorie(p.cat);
    cmds.push({
      g: 'projects', icone: 'project',
      label: titre,
      sub: cat + (p.annee ? ' · ' + p.annee : ''),
      kw: [p.titre_fr, p.titre_en, cat, (p.tech || []).join(' ')].join(' '),
      run: () => allerProjet(p)
    });
  });

  const sombre = document.documentElement.dataset.theme === 'dark';
  const motionOff = document.documentElement.dataset.motion === 'off';

  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_theme'), sub: sombre ? '→ clair' : '→ sombre',
    kw: 'theme sombre clair dark light apparence couleur mode',
    run: basculerTheme
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: en ? t('cmd_act_lang_back') : t('cmd_act_lang'), sub: en ? 'FR' : 'EN',
    kw: 'langue language english francais french fr en traduire',
    run: () => appliquerLangue(en ? 'fr' : 'en')
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_cv'), sub: 'PDF',
    kw: 'cv resume curriculum pdf telecharger download emploi stage',
    run: telechargerCV
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_copy'), sub: 'ademsouagui13@gmail.com',
    kw: 'copier email courriel contact adresse',
    run: copierCourriel
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_scan'), sub: 'WebGL · CPU · FPS',
    kw: 'diagnostic systeme scan benchmark fps gpu cpu performance outil',
    run: () => ouvrirModale('hud-modal')
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_github'), sub: 'github.com',
    kw: 'github code source depot repo git profil',
    run: () => window.open('https://github.com/ademsouagui13-cyber', '_blank', 'noopener')
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_linkedin'), sub: 'linkedin.com',
    kw: 'linkedin profil reseau professionnel',
    run: () => window.open('https://www.linkedin.com/in/adem-souagui-1550843b8/', '_blank', 'noopener')
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: motionOff ? t('cmd_act_motion_on') : t('cmd_act_motion'), sub: 'motion',
    kw: 'animation fond motion pause mouvement reduire arreter',
    run: basculerMouvement
  });
  cmds.push({
    g: 'actions', icone: 'action',
    label: t('cmd_act_top'), sub: '↑',
    kw: 'haut top accueil remonter scroll debut',
    run: () => allerA('#accueil')
  });

  return cmds;
}

/** Minuscules sans accents. Personne ne tape « CitéFlux » avec son accent dans
 *  une palette : « citeflux », « competences » et « resume » doivent tomber juste.
 *  La décomposition NFD garde la même longueur, donc les positions restent
 *  valables pour le surlignage. */
function normaliser(str) {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** Sous-séquence : les lettres de `aiguille` apparaissent dans l'ordre dans
 *  `foin`. Renvoie null sinon, et sinon un score qui récompense les lettres
 *  collées, plus la largeur de la fenêtre couverte — c'est elle qui empêche
 *  « snake » de traverser trois mots-clés pour se reconstituer. */
function sousSequence(aiguille, foin) {
  let i = 0;
  let score = 0;
  let suite = 0;
  let debut = -1;
  let fin = -1;

  for (let j = 0; j < foin.length && i < aiguille.length; j += 1) {
    if (foin[j] === aiguille[i]) {
      if (debut === -1) debut = j;
      fin = j;
      suite += 1;
      score += suite;
      i += 1;
    } else {
      suite = 0;
    }
  }

  if (i !== aiguille.length) return null;
  return { score, largeur: fin - debut + 1 };
}

/** Score de correspondance, du plus sûr au plus flou.
 *  Un mot trouvé dans le libellé vaut mieux qu'un mot trouvé dans les mots-clés,
 *  et la sous-séquence ne s'applique qu'à une fenêtre serrée — sinon « cfl »
 *  ramènerait la moitié du site à cause des technologies listées. */
function scoreCmd(requete, cmd) {
  if (!requete) return 1;

  const q = normaliser(requete);
  const label = normaliser(cmd.label);
  const sub = normaliser(cmd.sub || '');
  const kw = normaliser(cmd.kw || '');

  let i = label.indexOf(q);
  if (i !== -1) return 2000 - i + (i === 0 ? 500 : 0);

  i = sub.indexOf(q);
  if (i !== -1) return 1400 - i;

  i = kw.indexOf(q);
  if (i !== -1) return 900 - Math.min(i, 200);

  const dansLabel = sousSequence(q, label);
  if (dansLabel && dansLabel.largeur <= q.length * 8) return 400 + dansLabel.score;

  // Trois lettres minimum, et les lettres doivent rester groupées : au-delà de
  // quatre caractères par lettre tapée, ce n'est plus une abréviation, c'est du bruit.
  if (q.length >= 3) {
    const large = sousSequence(q, label + ' ' + sub + ' ' + kw);
    if (large && large.largeur <= q.length * 4) return Math.round(large.score * 0.5);
  }

  return -1;
}

function surligner(texte, requete) {
  if (!requete) return esc(texte);
  const q = normaliser(requete);
  const i = normaliser(texte).indexOf(q);
  if (i === -1) return esc(texte);
  return esc(texte.slice(0, i)) +
    '<mark class="cmd__mk">' + esc(texte.slice(i, i + q.length)) + '</mark>' +
    esc(texte.slice(i + q.length));
}

function rendreCmd(requete) {
  const liste = $('#cmd-list');
  const compteur = $('#cmd-count');
  if (!liste) return;

  const tous = construireCommandes();
  const notes = tous
    .map((cmd) => ({ cmd, score: scoreCmd(requete, cmd) }))
    .filter((x) => x.score > -1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 14);

  const groupes = [
    ['nav', 'cmd_group_nav'],
    ['projects', 'cmd_group_projects'],
    ['actions', 'cmd_group_actions']
  ];

  // L'ordre affiché est groupé, pas celui du score : on construit la liste
  // finale dans cet ordre, sinon la flèche du bas sauterait d'un groupe à
  // l'autre au hasard.
  const ordonne = [];
  groupes.forEach(([id]) => {
    notes.filter((x) => x.cmd.g === id).forEach((x) => ordonne.push(x.cmd));
  });

  cmdResults = ordonne;
  if (cmdIndex >= cmdResults.length) cmdIndex = 0;
  if (cmdIndex < 0) cmdIndex = 0;

  if (!cmdResults.length) {
    liste.innerHTML = '<p class="cmd__empty">' + esc(t('cmd_empty')) + '</p>';
    if (compteur) compteur.textContent = '';
    const champ = $('#cmd-input');
    if (champ) champ.setAttribute('aria-activedescendant', '');
    return;
  }

  let html = '';
  let rang = 0;
  groupes.forEach(([id, cle]) => {
    const dedans = notes.filter((x) => x.cmd.g === id);
    if (!dedans.length) return;
    html += '<p class="cmd__grp">' + esc(t(cle)) + '</p>';
    dedans.forEach(({ cmd }) => {
      const i = rang;
      html += '<button type="button" class="cmd__item' + (i === cmdIndex ? ' is-sel' : '') + '"' +
        ' role="option" id="cmd-i-' + i + '" aria-selected="' + (i === cmdIndex) + '" data-i="' + i + '">' +
        '<span class="cmd__ico" aria-hidden="true">' + CMD_ICONS[cmd.icone] + '</span>' +
        '<span class="cmd__txt">' +
          '<span class="cmd__lbl">' + surligner(cmd.label, requete) + '</span>' +
          (cmd.sub ? '<span class="cmd__sub">' + esc(cmd.sub) + '</span>' : '') +
        '</span>' +
      '</button>';
      rang += 1;
    });
  });

  liste.innerHTML = html;

  if (compteur) compteur.textContent = t('cmd_count').replace('{n}', String(cmdResults.length));
  majCmdSelection(false);
}

function majCmdSelection(defiler) {
  const liste = $('#cmd-list');
  const champ = $('#cmd-input');
  if (!liste) return;

  $$('.cmd__item', liste).forEach((el) => {
    const actif = Number(el.getAttribute('data-i')) === cmdIndex;
    el.classList.toggle('is-sel', actif);
    el.setAttribute('aria-selected', String(actif));
  });

  const actif = $('.cmd__item.is-sel', liste);
  if (champ) {
    champ.setAttribute('aria-activedescendant', actif ? actif.id : '');
  }
  if (actif && defiler) actif.scrollIntoView({ block: 'nearest' });
}

function executerCmd(i) {
  const cmd = cmdResults[i];
  if (!cmd) return;
  fermerCmd();
  // Une frame plus tard : l'overlay a disparu, le défilement ne se bat pas
  // avec la restauration du focus.
  setTimeout(() => { cmd.run(); }, 12);
}

function ouvrirCmd() {
  const el = $('#cmd');
  const champ = $('#cmd-input');
  if (!el || !champ) return;
  if (!el.classList.contains('hidden')) return;

  cmdFocusAvant = document.activeElement;
  el.classList.remove('hidden');
  document.documentElement.classList.add('cmd-open');
  document.body.style.overflow = 'hidden';

  champ.value = '';
  cmdIndex = 0;
  rendreCmd('');
  champ.focus();
}

function fermerCmd() {
  const el = $('#cmd');
  if (!el || el.classList.contains('hidden')) return;

  el.classList.add('hidden');
  document.documentElement.classList.remove('cmd-open');
  document.body.style.overflow = '';

  if (cmdFocusAvant && typeof cmdFocusAvant.focus === 'function') cmdFocusAvant.focus();
  cmdFocusAvant = null;
}

function initPalette() {
  const el = $('#cmd');
  const champ = $('#cmd-input');
  if (!el || !champ) return;

  // Sur Mac on affiche ⌘, ailleurs Ctrl. C'est un détail, mais un raccourci
  // qui affiche la mauvaise touche ne se retient pas.
  const kbd = $('#cmd-kbd');
  if (kbd && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) kbd.textContent = '⌘';

  const ouvrir = $('#cmd-open');
  if (ouvrir) ouvrir.addEventListener('click', ouvrirCmd);

  $$('[data-cmd-close]').forEach((n) => n.addEventListener('click', fermerCmd));

  champ.addEventListener('input', () => {
    cmdIndex = 0;
    rendreCmd(champ.value);
  });

  // La souris sélectionne, sans voler le focus du champ.
  $('#cmd-list')?.addEventListener('pointermove', (e) => {
    const item = e.target.closest('.cmd__item');
    if (!item) return;
    const i = Number(item.getAttribute('data-i'));
    if (i === cmdIndex) return;
    cmdIndex = i;
    majCmdSelection(false);
  });

  $('#cmd-list')?.addEventListener('click', (e) => {
    const item = e.target.closest('.cmd__item');
    if (item) executerCmd(Number(item.getAttribute('data-i')));
  });

  el.addEventListener('keydown', (e) => {
    const n = cmdResults.length;

    if (e.key === 'Escape') { e.preventDefault(); fermerCmd(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdIndex = n ? (cmdIndex + 1) % n : 0; majCmdSelection(true); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); cmdIndex = n ? (cmdIndex - 1 + n) % n : 0; majCmdSelection(true); return; }
    if (e.key === 'Home') { e.preventDefault(); cmdIndex = 0; majCmdSelection(true); return; }
    if (e.key === 'End') { e.preventDefault(); cmdIndex = Math.max(0, n - 1); majCmdSelection(true); return; }
    if (e.key === 'Enter') { e.preventDefault(); executerCmd(cmdIndex); return; }

    // Tab reste dans la palette : on ne peut pas se perdre derrière l'overlay.
    if (e.key === 'Tab') {
      e.preventDefault();
      champ.focus();
    }
  });

  // Raccourci global : Ctrl+K, ⌘K, et « / » hors d'un champ de saisie.
  document.addEventListener('keydown', (e) => {
    const touche = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && touche === 'k') {
      e.preventDefault();
      if (el.classList.contains('hidden')) ouvrirCmd(); else fermerCmd();
      return;
    }
    if (touche === '/' && !estDansUnChamp(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      ouvrirCmd();
    }
  });
}

/* ----------------------------------------------------------------------------
   12. CHAMP DE COURANT
   Des filaments qui suivent un champ d'angles dérivé de deux sinusoïdes
   croisées. Chaque particule laisse une traînée que l'on estompe à chaque
   image avec un rectangle presque transparent — c'est ce qui donne la texture
   de soie plutôt qu'un trait net.

   Coût : cent dix traits de trois pixels, aucune image, aucune bibliothèque.
   Le champ s'efface vers le bas en CSS, donc il ne passe jamais derrière un
   paragraphe.
   ---------------------------------------------------------------------------- */
function initFlux() {
  const canvas = $('#flux');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const mobile = window.matchMedia('(max-width: 699px)').matches;
  const NOMBRE = mobile ? 45 : 120;
  const VITESSE = 1.35;
  const PORTEE = 38000;   // rayon d'influence du curseur, au carré
  const QUEUE = 34;       // points mémorisés par filament : c'est la longueur du fil
  // Demi-résolution, étirée en CSS. Quatre fois moins de pixels à effacer à
  // chaque image, et des traits naturellement adoucis : c'est plus rapide et
  // plus beau qu'un rendu pleine résolution.
  const ECHELLE = 0.5;

  let largeur = 0;
  let hauteur = 0;
  let teinte = '#156B40';
  let particules = [];
  let temps = 0;
  let pointeurX = -9999;
  let pointeurY = -9999;

  // Régulateur : on ne suppose pas que la machine suivra. On compte les images
  // réellement produites et on s'allège si besoin. Mieux vaut un fond plus
  // discret qu'une page qui saccade.
  let vivant = true;
  let images = 0;
  let dernierControle = 0;
  let ajuste = false;

  const actif = () => vivant && document.documentElement.dataset.motion !== 'off' && !document.hidden;

  /** La couleur vient du thème : une seule lecture, puis on écoute l'attribut. */
  function lireTeinte() {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    if (v) teinte = v;
  }

  function nouvelle() {
    return {
      x: Math.random() * largeur,
      y: Math.random() * hauteur,
      pts: [],
      age: 0,
      vie: 220 + Math.random() * 400,
      finesse: 1 + Math.random() * 1.2
    };
  }

  function mesurer() {
    largeur = canvas.clientWidth;
    hauteur = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(largeur * ECHELLE));
    canvas.height = Math.max(1, Math.round(hauteur * ECHELLE));
    ctx.setTransform(ECHELLE, 0, 0, ECHELLE, 0, 0);
    ctx.clearRect(0, 0, largeur, hauteur);
    particules = Array.from({ length: NOMBRE }, nouvelle);
  }

  /** Champ d'angles. Deux sinusoïdes croisées et une diagonale : le motif est
   *  stable d'une machine à l'autre, contrairement à un bruit aléatoire. */
  function angle(x, y, t) {
    return Math.sin(x * 0.0016 + t * 0.00011) * 1.7
         + Math.cos(y * 0.0021 - t * 0.00015) * 1.7
         + Math.sin((x + y) * 0.0009 + t * 0.00007) * 1.1;
  }

  function dessiner() {
    requestAnimationFrame(dessiner);
    if (!actif()) return;

    temps += 16;

    // Contrôle de charge, après la mise en route (le chargement fausse la
    // première mesure) puis une seule fois.
    const maintenant = performance.now();
    if (!dernierControle) dernierControle = maintenant;
    images += 1;
    if (!ajuste && maintenant - dernierControle > 4000) {
      ajuste = true;
      const fps = images / ((maintenant - dernierControle) / 1000);
      if (fps < 20) {
        // La machine ne suit pas : on retire le champ plutôt que de la faire ramer.
        vivant = false;
        canvas.style.display = 'none';
        return;
      }
      if (fps < 38) {
        // Juste en dessous du confort : moitié moins de filaments.
        particules.length = Math.round(NOMBRE * 0.45);
      }
    }

    // Pas d'estompe par composition alpha : elle coûtait cinquante images par
    // seconde à elle seule. On efface franchement et on redessine la queue de
    // chaque filament à partir de ses points mémorisés — même résultat, sans
    // mélange de pixels.
    ctx.clearRect(0, 0, largeur, hauteur);

    ctx.strokeStyle = teinte;
    ctx.globalAlpha = 0.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let i = 0; i < particules.length; i += 1) {
      const p = particules[i];
      const a = angle(p.x, p.y, temps);
      let dx = Math.cos(a) * VITESSE;
      let dy = Math.sin(a) * VITESSE;

      // Le curseur écarte doucement les filaments : le fond réagit sans qu'on
      // ait besoin de cliquer dessus.
      const ecartX = p.x - pointeurX;
      const ecartY = p.y - pointeurY;
      const d2 = ecartX * ecartX + ecartY * ecartY;
      if (d2 < PORTEE && d2 > 1) {
        const force = (1 - d2 / PORTEE) * 1.5;
        const d = Math.sqrt(d2);
        dx += (ecartX / d) * force;
        dy += (ecartY / d) * force;
      }

      p.x += dx;
      p.y += dy;
      p.age += 1;

      p.pts.push(p.x, p.y);
      if (p.pts.length > QUEUE * 2) p.pts.splice(0, 2);

      if (p.age > p.vie || p.x < -30 || p.x > largeur + 30 || p.y < -30 || p.y > hauteur + 30) {
        Object.assign(p, nouvelle());
      }

      if (p.pts.length < 4) continue;

      ctx.beginPath();
      ctx.lineWidth = p.finesse;
      ctx.moveTo(p.pts[0], p.pts[1]);
      for (let k = 2; k < p.pts.length; k += 2) {
        ctx.lineTo(p.pts[k], p.pts[k + 1]);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  }

  new MutationObserver(lireTeinte).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  window.addEventListener('pointermove', (e) => {
    pointeurX = e.clientX;
    pointeurY = e.clientY;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointeurX = -9999;
    pointeurY = -9999;
  });

  let attente = 0;
  window.addEventListener('resize', () => {
    clearTimeout(attente);
    attente = setTimeout(mesurer, 180);
  });

  lireTeinte();
  mesurer();
  dessiner();
}

/* ----------------------------------------------------------------------------
   DÉMARRAGE
   ---------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFond();
  initLangue();
  initNav();
  initProgress();
  rendreCompetences();
  initProjets();
  initFormulaire();
  initModales();
  initCopieCourriel();
  initPalette();
  initFlux();
  initAnnee();
  initHorloge();
  initReveal();
  initCompteurs(); // après initProjets : les valeurs réelles sont déjà écrites
});
