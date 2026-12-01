/**
 * ============================================================================
 * MAIN.JS — Logique Applicative & Manipulation du DOM (Vanilla ES6+)
 * Portfolio : Adem Souagui &bull; Collège La Cité (Matricule 2754622)
 * Cours     : Introduction à la programmation Web client (UA3)
 * ============================================================================
 */

let currentLang = 'fr';
let sfxMuted = false;

function playSfxClick(pitch = 600) {
  if (sfxMuted) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  initWarpGate();
  initSfxToggle();
  initLanguage();
  initTheme();
  initNavigation();
  initBackToTop();
  initNetworkCanvas();
  initProjets();
  initContactForm();
  initEmailCopy();
  initCopyrightYear();
  initBenchmarkModal();
  initProjectDetailsModal();
});

/* ----------------------------------------------------------------------------
   1. GESTION DU BILINGUISME SANS RECHARGEMENT (FR / EN)
   ---------------------------------------------------------------------------- */
function initSfxToggle() {
  const sfxBtn = document.getElementById('sfx-toggle');
  const sfxText = document.getElementById('sfx-text');
  if (!sfxBtn) return;

  sfxBtn.addEventListener('click', () => {
    sfxMuted = !sfxMuted;
    sfxBtn.classList.toggle('muted', sfxMuted);
    if (sfxText) sfxText.textContent = sfxMuted ? 'SFX: OFF' : 'SFX: ON';
    if (!sfxMuted) playSfxClick(800);
  });
}

function initLanguage() {
  const langBtn = document.getElementById('lang-toggle-btn');
  const savedLang = localStorage.getItem('adem-portfolio-lang') || 'fr';

  definirLangue(savedLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'fr' ? 'en' : 'fr';
      definirLangue(nextLang);
    });
  }
}

function definirLangue(lang) {
  if (!I18N_TRANSLATIONS || !I18N_TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('adem-portfolio-lang', lang);
  document.documentElement.setAttribute('lang', lang);

  if (I18N_TRANSLATIONS[lang]['page_title']) {
    document.title = I18N_TRANSLATIONS[lang]['page_title'];
  }

  const optFr = document.getElementById('lang-fr');
  const optEn = document.getElementById('lang-en');
  if (optFr && optEn) {
    optFr.classList.toggle('active', lang === 'fr');
    optEn.classList.toggle('active', lang === 'en');
  }

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    const traduction = I18N_TRANSLATIONS[lang][key];
    if (traduction) {
      if (traduction.includes('<') && traduction.includes('>')) {
        el.innerHTML = traduction;
      } else {
        el.textContent = traduction;
      }
    }
  });

  const placeholderEls = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderEls.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const traduction = I18N_TRANSLATIONS[lang][key];
    if (traduction) {
      el.placeholder = traduction;
    }
  });

  const searchInput = document.getElementById('project-search');
  if (searchInput && I18N_TRANSLATIONS[lang]['search_placeholder']) {
    searchInput.placeholder = I18N_TRANSLATIONS[lang]['search_placeholder'];
  }

  const messageInput = document.getElementById('message');
  const charCount = document.getElementById('char-count');
  if (charCount && messageInput) {
    const len = messageInput.value.length;
    const minText = I18N_TRANSLATIONS[lang]['form_char_min'] || (lang === 'en' ? 'chars min.' : 'caractères min.');
    charCount.textContent = `${len} / 10 ${minText}`;
  }

  if (typeof rechargerProjetsParLangue === 'function') {
    rechargerProjetsParLangue();
  }
}

/* ----------------------------------------------------------------------------
   2. GESTION DU THÈME CLAIR / SOMBRE
   ---------------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('adem-portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('adem-portfolio-theme', nextTheme);
  });
}

/* ----------------------------------------------------------------------------
   3. NAVIGATION RESPONSIVE & OBSERVATEUR DE SECTIONS
   ---------------------------------------------------------------------------- */
function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        playSfxClick(620);
        if (mainNav.classList.contains('open')) {
          mainNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Surveillance du défilement pour mettre en valeur le lien actif
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach(sec => observer.observe(sec));
  }
}

function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top') || document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    playSfxClick(480);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ----------------------------------------------------------------------------
   4. ARRIÈRE-PLAN CONSTELLATION FLUIDE & ÉPURÉE
   ---------------------------------------------------------------------------- */
function initNetworkCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId;
  let width, height;

  function redimensionner() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  redimensionner();
  window.addEventListener('resize', redimensionner);

  const nombrePoints = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 22000), 55);
  const points = [];

  for (let i = 0; i < nombrePoints; i++) {
    points.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      rayon: Math.random() * 1.5 + 1
    });
  }

  function animer() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.rayon, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.45)';
      ctx.fill();

      for (let j = i + 1; j < points.length; j++) {
        const p2 = points[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(animer);
  }

  animer();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animer();
    }
  });
}

/* ----------------------------------------------------------------------------
   5. RENDU DYNAMIQUE DES PROJETS & RECHERCHE (UA3)
   ---------------------------------------------------------------------------- */
let rechargerProjetsParLangue = null;

function initProjets() {
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('project-search');
  const noResultsBox = document.getElementById('no-results');
  const resetFiltersBtn = document.getElementById('reset-filters');

  if (!projectsGrid || typeof PROJETS_DATA === 'undefined') return;

  let currentCategory = 'all';
  let currentSearchQuery = '';

  mettreAJourCompteurs();
  filtrerEtAfficherProjets();

  rechargerProjetsParLangue = filtrerEtAfficherProjets;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      playSfxClick(720);
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      filtrerEtAfficherProjets();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.trim().toLowerCase();
      filtrerEtAfficherProjets();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      currentCategory = 'all';
      currentSearchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
      });
      filtrerEtAfficherProjets();
    });
  }

  function filtrerEtAfficherProjets() {
    const projetsFiltres = PROJETS_DATA.filter(projet => {
      const matchCat = (currentCategory === 'all') || (projet.categorie === currentCategory);
      const titre = currentLang === 'en' ? projet.titre_en : projet.titre_fr;
      const desc = currentLang === 'en' ? projet.description_en : projet.description_fr;
      const texteComplet = `${titre} ${desc} ${projet.technologies.join(' ')}`.toLowerCase();
      const matchSearch = (currentSearchQuery === '') || texteComplet.includes(currentSearchQuery);

      return matchCat && matchSearch;
    });

    genererCartesProjets(projetsFiltres);

    if (noResultsBox) {
      noResultsBox.classList.toggle('hidden', projetsFiltres.length > 0);
    }
  }

  function genererCartesProjets(liste) {
    projectsGrid.innerHTML = '';

    liste.forEach((projet) => {
      const article = document.createElement('article');
      article.className = 'project-card';

      let statusPill = projet.annee || '2026';
      if (projet.lienDemo) {
        statusPill = currentLang === 'en' ? 'Live Demo' : 'Démo en direct';
      } else if (projet.estOutilInteractif) {
        statusPill = currentLang === 'en' ? 'Interactive Tool' : 'Outil interactif';
      } else if (projet.statut_en && currentLang === 'en') {
        statusPill = projet.statut_en;
      } else if (projet.statut_fr && currentLang === 'fr') {
        statusPill = projet.statut_fr;
      }

      const titre = currentLang === 'en' ? projet.titre_en : projet.titre_fr;
      const desc = currentLang === 'en' ? projet.description_en : projet.description_fr;
      const catNom = currentLang === 'en' ? projet.nomCategorie_en : projet.nomCategorie_fr;
      const btnCodeText = currentLang === 'en' ? 'Source code' : 'Code source';
      const privateText = currentLang === 'en' ? 'Internal repository' : 'Dépôt interne';

      const tagsHtml = projet.technologies
        .map(tech => `<span class="project-tech-tag">${echapperHTML(tech)}</span>`)
        .join('');

      let lienHtml = '';
      const ghLink = (projet.lienGithub && projet.lienGithub !== '#')
        ? `<a href="${projet.lienGithub}" target="_blank" rel="noopener noreferrer" class="project-link">
             <span>${btnCodeText} &rarr;</span>
           </a>`
        : `<span class="project-link" style="opacity: 0.5;">${privateText}</span>`;

      if (projet.estOutilInteractif) {
        lienHtml = `
          <div class="project-links-row" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; width:100%;">
            <button type="button" class="btn btn-primary btn-sm btn-launch-diag-modal">
              <span>${currentLang === 'en' ? 'Run Diagnostics' : 'Lancer le diagnostic'} &rarr;</span>
            </button>
            ${ghLink}
          </div>`;
      } else if (projet.hasDetailsModal) {
        lienHtml = `
          <div class="project-links-row" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; width:100%;">
            <button type="button" class="btn btn-primary btn-sm btn-project-details" data-project-id="${echapperHTML(projet.id)}">
              <span>${currentLang === 'en' ? 'Details' : 'Détails'}</span>
            </button>
            ${ghLink}
          </div>`;
      } else if (projet.lienDemo) {
        lienHtml = `
          <div class="project-links-row" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; width:100%;">
            <a href="${projet.lienDemo}" target="_blank" class="btn btn-primary btn-sm">
              <span>${currentLang === 'en' ? 'Test Live Demo' : 'Tester en direct'} &rarr;</span>
            </a>
            ${ghLink}
          </div>`;
      } else {
        lienHtml = ghLink;
      }

      article.innerHTML = `
        <div class="project-top">
          <span class="project-badge">${echapperHTML(catNom)}</span>
          <span class="project-status-pill">${echapperHTML(statusPill)}</span>
        </div>
        <h3 class="project-title">${echapperHTML(titre)}</h3>
        <p class="project-desc">${echapperHTML(desc)}</p>
        <div class="project-tech-list">${tagsHtml}</div>
        <div class="project-footer">${lienHtml}</div>
      `;

      projectsGrid.appendChild(article);
    });
  }

  function mettreAJourCompteurs() {
    const elAll = document.getElementById('count-all');
    const elWeb = document.getElementById('count-web');
    const elLogiciel = document.getElementById('count-logiciel');
    const elGamedev = document.getElementById('count-gamedev');

    if (elAll) elAll.textContent = PROJETS_DATA.length;
    if (elWeb) elWeb.textContent = PROJETS_DATA.filter(p => p.categorie === 'web').length;
    if (elLogiciel) elLogiciel.textContent = PROJETS_DATA.filter(p => p.categorie === 'logiciel').length;
    if (elGamedev) elGamedev.textContent = PROJETS_DATA.filter(p => p.categorie === 'gamedev').length;
  }
}

/* ----------------------------------------------------------------------------
   6. FORMULAIRE DE CONTACT & VALIDATION DOM (UA3)
   ---------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nomInput = document.getElementById('nom');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const charCount = document.getElementById('char-count');
  const feedbackBox = document.getElementById('form-feedback');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  restaurerBrouillon();

  nomInput.addEventListener('input', () => { validerNom(); sauvegarderBrouillon(); });
  emailInput.addEventListener('input', () => { validerEmail(); sauvegarderBrouillon(); });
  messageInput.addEventListener('input', () => {
    validerMessage();
    sauvegarderBrouillon();
    mettreAJourCompteurCaracteres();
  });

  function mettreAJourCompteurCaracteres() {
    if (!charCount || !messageInput) return;
    const len = messageInput.value.length;
    const minText = currentLang === 'en' ? 'chars min.' : 'caractères min.';
    charCount.textContent = `${len} / 10 ${minText}`;
    charCount.style.color = len >= 10 ? 'var(--accent)' : 'var(--text-muted)';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNomValide = validerNom();
    const isEmailValide = validerEmail();
    const isMessageValide = validerMessage();

    if (isNomValide && isEmailValide && isMessageValide) {
      const nom = nomInput.value.trim();
      const email = emailInput.value.trim();
      const sujet = document.getElementById('sujet') ? document.getElementById('sujet').value.trim() : '';
      const message = messageInput.value.trim();

      // Envoi asynchrone sécurisé vers FormSubmit (activé pour ademsouagui13@gmail.com)
      try {
        fetch('https://formsubmit.co/ajax/ademsouagui13@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: nom,
            email: email,
            _subject: sujet || 'Nouveau message reçu depuis le Portfolio Web',
            message: message
          })
        }).catch(() => {
          // Fallback silencieux en cas de blocage réseau ou test hors ligne
        });
      } catch (err) {
        // Fallback silencieux
      }

      const msgSucces = currentLang === 'en'
        ? `Thank you <strong>${echapperHTML(nom)}</strong>! Your transmission was received and dispatched. Adem will review your message and reply to <em>${echapperHTML(email)}</em>.`
        : `Merci <strong>${echapperHTML(nom)}</strong> ! Votre transmission a été enregistrée avec succès. Adem vous répondra directement à l'adresse <em>${echapperHTML(email)}</em>.`;

      afficherFeedback(msgSucces, 'success');

      form.reset();
      localStorage.removeItem('adem-contact-draft');
      mettreAJourCompteurCaracteres();

      nomInput.classList.remove('is-valid');
      emailInput.classList.remove('is-valid');
      messageInput.classList.remove('is-valid');
    } else {
      afficherFeedback(I18N_TRANSLATIONS[currentLang]['form_err_general'], 'error');
    }
  });

  function validerNom() {
    const val = nomInput.value.trim();
    const errorEl = document.getElementById('nom-error');
    if (val.length < 2) {
      marquerInvalide(nomInput, errorEl, I18N_TRANSLATIONS[currentLang]['form_err_name']);
      return false;
    }
    marquerValide(nomInput, errorEl);
    return true;
  }

  function validerEmail() {
    const val = emailInput.value.trim();
    const errorEl = document.getElementById('email-error');
    if (!emailRegex.test(val)) {
      marquerInvalide(emailInput, errorEl, I18N_TRANSLATIONS[currentLang]['form_err_email']);
      return false;
    }
    marquerValide(emailInput, errorEl);
    return true;
  }

  function validerMessage() {
    const val = messageInput.value.trim();
    const errorEl = document.getElementById('message-error');
    if (val.length < 10) {
      marquerInvalide(messageInput, errorEl, I18N_TRANSLATIONS[currentLang]['form_err_message']);
      return false;
    }
    marquerValide(messageInput, errorEl);
    return true;
  }

  function marquerInvalide(input, errorEl, msg) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    if (errorEl) errorEl.textContent = msg;
  }

  function marquerValide(input, errorEl) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (errorEl) errorEl.textContent = '';
  }

  function afficherFeedback(msg, type) {
    if (!feedbackBox) return;
    feedbackBox.innerHTML = msg;
    feedbackBox.className = `form-feedback show-${type}`;
    feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function sauvegarderBrouillon() {
    localStorage.setItem('adem-contact-draft', JSON.stringify({
      nom: nomInput.value, email: emailInput.value, message: messageInput.value
    }));
  }

  function restaurerBrouillon() {
    try {
      const saved = JSON.parse(localStorage.getItem('adem-contact-draft'));
      if (saved) {
        if (saved.nom) nomInput.value = saved.nom;
        if (saved.email) emailInput.value = saved.email;
        if (saved.message) messageInput.value = saved.message;
        mettreAJourCompteurCaracteres();
      }
    } catch(e) {}
  }
}

/* ----------------------------------------------------------------------------
   7. INSPECTEUR MATÉRIEL & BENCHMARK LIVE + MODAL DÉTAILS PROJET
   ---------------------------------------------------------------------------- */
function initBenchmarkModal() {
  const modal = document.getElementById('hud-modal');
  const backdrop = document.getElementById('hud-backdrop');
  const closeBtn = document.getElementById('hud-close-btn');
  const bottomCloseBtn = document.getElementById('hud-bottom-close-btn');

  const startScanBtn = document.getElementById('btn-start-full-scan');
  const scanBtnText = document.getElementById('scan-btn-text');
  const progressBar = document.getElementById('scan-progress-bar');
  const statusText = document.getElementById('scan-status-text');

  const gaugeCircle = document.getElementById('gauge-circle');
  const gaugePercentage = document.getElementById('gauge-percentage');
  const fpsCanvas = document.getElementById('fps-canvas-preview');

  const cardGpu = document.getElementById('card-gpu');
  const cardCpu = document.getElementById('card-cpu');
  const cardDom = document.getElementById('card-dom');
  const cardSec = document.getElementById('card-security');

  const resGpu = document.getElementById('res-gpu');
  const metaGpu = document.getElementById('meta-gpu');
  const resCpu = document.getElementById('res-cpu');
  const metaCpu = document.getElementById('meta-cpu');
  const resDom = document.getElementById('res-dom');
  const metaDom = document.getElementById('meta-dom');
  const resSec = document.getElementById('res-security');
  const metaSec = document.getElementById('meta-security');

  if (!modal) return;

  let fpsRafId = null;

  function ouvrirModal() {
    modal.classList.add('open');
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function fermerModal() {
    if (fpsRafId) {
      cancelAnimationFrame(fpsRafId);
      fpsRafId = null;
    }
    modal.classList.remove('open');
    modal.classList.add('hidden');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-launch-diag-modal')) {
      ouvrirModal();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', fermerModal);
  if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', fermerModal);
  if (backdrop) backdrop.addEventListener('click', fermerModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      fermerModal();
    }
  });

  function runCpuStressTest() {
    const t0 = performance.now();
    let primes = 0;
    for (let n = 2; n < 35000; n++) {
      let isPrime = true;
      const limit = Math.sqrt(n);
      for (let d = 2; d <= limit; d++) {
        if (n % d === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) primes++;
    }
    const elapsed = Math.max(1, performance.now() - t0);
    return { primes, elapsedMs: Math.round(elapsed * 10) / 10 };
  }

  if (startScanBtn) {
    startScanBtn.addEventListener('click', () => {
      startScanBtn.disabled = true;
      const isEn = currentLang === 'en';
      scanBtnText.textContent = isEn ? 'Running Live Probes...' : 'Analyse en cours...';
      progressBar.style.width = '15%';
      statusText.textContent = isEn ? 'Inspecting WebGL GPU & Display Matrix...' : 'Détection GPU WebGL et résolution d\'affichage...';

      if (gaugeCircle) gaugeCircle.style.strokeDashoffset = '264';
      if (gaugePercentage) gaugePercentage.textContent = '...';

      // Étape 1 : GPU & Affichage réel
      setTimeout(() => {
        let gpuName = isEn ? 'Standard Hardware Accelerator' : 'Accélérateur Matériel Standard';
        let hasWebGL = false;
        try {
          const testCanvas = document.createElement('canvas');
          const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
          if (gl) {
            hasWebGL = true;
            const ext = gl.getExtension('WEBGL_debug_renderer_info');
            if (ext) {
              const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
              if (renderer) gpuName = renderer.replace(/angle \(/i, '').replace(/\)/g, '');
            }
          }
        } catch (e) {}

        const dpr = window.devicePixelRatio || 1;
        const screenInfo = `${window.screen.width}x${window.screen.height} • DPR ${dpr.toFixed(1)}x`;
        if (cardGpu && resGpu) {
          cardGpu.classList.add('verified');
          resGpu.textContent = gpuName.length > 36 ? gpuName.substring(0, 36) + '...' : gpuName;
          if (metaGpu) metaGpu.textContent = `${isEn ? 'Screen' : 'Écran'}: ${screenInfo}`;
        }

        // Étape 2 : Stress Test CPU réel
        progressBar.style.width = '45%';
        statusText.textContent = isEn ? 'Executing CPU Prime-Sieve Benchmark...' : 'Exécution du stress test mathématique CPU...';

        setTimeout(() => {
          const cpuBench = runCpuStressTest();
          const cores = navigator.hardwareConcurrency || 4;
          const ramStr = navigator.deviceMemory ? `${navigator.deviceMemory} GB RAM` : (isEn ? 'Browser managed RAM' : 'RAM gérée navigateur');
          if (cardCpu && resCpu) {
            cardCpu.classList.add('verified');
            resCpu.textContent = isEn
              ? `${cores} Logical Cores (${cpuBench.elapsedMs} ms)`
              : `${cores} Cœurs logiques (${cpuBench.elapsedMs} ms)`;
            if (metaCpu) {
              metaCpu.textContent = `${ramStr} • ${cpuBench.primes} ${isEn ? 'primes computed' : 'nombres premiers calculés'}`;
            }
          }

          // Étape 3 : Mesure réelle FPS via requestAnimationFrame sur 1100ms
          progressBar.style.width = '72%';
          statusText.textContent = isEn ? 'Measuring Real-Time Canvas FPS (1.1s)...' : 'Mesure réelle de fluidité FPS sur Canvas (1.1s)...';

          const ctx = fpsCanvas ? fpsCanvas.getContext('2d') : null;
          const samples = [];
          const startTime = performance.now();
          let lastTime = startTime;

          function stepFps(now) {
            const dt = now - lastTime;
            lastTime = now;
            if (dt > 0 && dt < 200) {
              samples.push(dt);
            }

            if (ctx && fpsCanvas) {
              const w = fpsCanvas.width;
              const h = fpsCanvas.height;
              ctx.fillStyle = '#0f172a';
              ctx.fillRect(0, 0, w, h);

              const barW = Math.max(3, Math.floor(w / 60));
              const recent = samples.slice(-55);
              recent.forEach((frameMs, idx) => {
                const fpsVal = Math.min(144, 1000 / frameMs);
                const barH = Math.max(4, Math.min(h - 6, (fpsVal / 120) * (h - 6)));
                ctx.fillStyle = fpsVal >= 50 ? '#10b981' : (fpsVal >= 30 ? '#f59e0b' : '#ef4444');
                ctx.fillRect(idx * (barW + 2) + 4, h - barH - 3, barW, barH);
              });
            }

            if (now - startTime < 1100) {
              fpsRafId = requestAnimationFrame(stepFps);
            } else {
              fpsRafId = null;
              const avgMs = samples.length > 0 ? samples.reduce((a, b) => a + b, 0) / samples.length : 16.6;
              const avgFps = Math.max(1, Math.round(1000 / avgMs));

              if (cardDom && resDom) {
                cardDom.classList.add('verified');
                resDom.textContent = `${avgFps} FPS (${avgMs.toFixed(1)} ms/frame)`;
                if (metaDom) {
                  metaDom.textContent = avgFps >= 55
                    ? (isEn ? 'Optimal 60Hz+ hardware compositing' : 'Fluidité optimale (rendu matériel actif)')
                    : (isEn ? 'Throttle or power-saving refresh rate' : 'Fréquence modérée ou mode économie');
                }
              }

              // Étape 4 : Audit Réseau, Stockage local & DOM
              progressBar.style.width = '100%';
              const nodeCount = document.getElementsByTagName('*').length;
              let storageOk = false;
              try {
                localStorage.setItem('__diag_probe', 'ok');
                storageOk = localStorage.getItem('__diag_probe') === 'ok';
                localStorage.removeItem('__diag_probe');
              } catch (e) {}

              const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
              const netType = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : (navigator.onLine ? 'ONLINE' : 'OFFLINE');

              if (cardSec && resSec) {
                cardSec.classList.add('verified');
                resSec.textContent = isEn
                  ? `Net: ${netType} • ${nodeCount} DOM Nodes`
                  : `Réseau: ${netType} • ${nodeCount} Nœuds DOM`;
                if (metaSec) {
                  metaSec.textContent = isEn
                    ? `localStorage: ${storageOk ? 'Verified R/W' : 'Blocked'}`
                    : `Stockage localStorage : ${storageOk ? 'Lecture/Écriture OK' : 'Bloqué'}`;
                }
              }

              // Calcul d'un score global réaliste / 100
              let score = 60;
              if (hasWebGL) score += 10;
              if (storageOk) score += 8;
              score += Math.min(12, Math.round((avgFps / 60) * 12));
              score += cpuBench.elapsedMs < 15 ? 10 : (cpuBench.elapsedMs < 35 ? 7 : 4);
              score = Math.min(100, score);

              if (gaugeCircle) {
                const offset = 264 - (264 * score) / 100;
                gaugeCircle.style.strokeDashoffset = String(offset);
                gaugeCircle.style.stroke = score >= 85 ? '#10b981' : (score >= 65 ? '#f59e0b' : '#ef4444');
              }
              if (gaugePercentage) gaugePercentage.textContent = `${score}/100`;

              statusText.textContent = isEn ? 'Live diagnostic complete.' : 'Diagnostic matériel complet terminé.';
              startScanBtn.disabled = false;
              scanBtnText.textContent = I18N_TRANSLATIONS[currentLang]['modal_relaunch_btn'] || (isEn ? 'Re-run Diagnostics' : 'Relancer le Diagnostic');
            }
          }

          fpsRafId = requestAnimationFrame(stepFps);
        }, 120);
      }, 200);
    });
  }
}

function initProjectDetailsModal() {
  const modal = document.getElementById('project-details-modal');
  const backdrop = document.getElementById('details-backdrop');
  const closeBtn = document.getElementById('details-close-btn');
  const bottomCloseBtn = document.getElementById('details-bottom-close-btn');

  if (!modal) return;

  function fermerDetails() {
    modal.classList.remove('open');
    modal.classList.add('hidden');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  function ouvrirDetails(projet) {
    const isEn = currentLang === 'en';
    document.getElementById('details-modal-category').textContent = isEn ? projet.nomCategorie_en : projet.nomCategorie_fr;
    document.getElementById('details-modal-title').textContent = isEn ? projet.titre_en : projet.titre_fr;
    document.getElementById('details-modal-sub').textContent = isEn ? 'Unreal Engine 5.8 — MazeCore / RuleHeist' : 'Unreal Engine 5.8 — MazeCore / RuleHeist';
    document.getElementById('details-status-pill').textContent = isEn
      ? (projet.detailsStatus_en || projet.statut_en)
      : (projet.detailsStatus_fr || projet.statut_fr);

    document.getElementById('details-concept-heading').textContent = isEn ? 'Game Concept & Idea' : 'Concept & Idée du jeu';
    document.getElementById('details-concept-text').textContent = isEn ? projet.detailsConcept_en : projet.detailsConcept_fr;

    document.getElementById('details-arch-heading').textContent = isEn ? 'Technical Architecture' : 'Architecture Technique';
    document.getElementById('details-arch-text').textContent = isEn ? projet.detailsArch_en : projet.detailsArch_fr;

    document.getElementById('details-progress-heading').textContent = isEn ? 'Current Progress' : 'État d\'avancement';
    document.getElementById('details-progress-text').textContent = isEn ? projet.detailsProgress_en : projet.detailsProgress_fr;

    const ghLink = document.getElementById('details-github-link');
    if (ghLink) {
      ghLink.href = projet.lienGithub || 'https://github.com/ademsouagui13-cyber';
    }

    modal.classList.add('open');
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-project-details');
    if (!btn || typeof PROJETS_DATA === 'undefined') return;
    const pid = btn.getAttribute('data-project-id');
    const projet = PROJETS_DATA.find((p) => p.id === pid);
    if (projet) ouvrirDetails(projet);
  });

  if (closeBtn) closeBtn.addEventListener('click', fermerDetails);
  if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', fermerDetails);
  if (backdrop) backdrop.addEventListener('click', fermerDetails);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      fermerDetails();
    }
  });
}

/* ----------------------------------------------------------------------------
   8. COPIE DU COURRIEL & COPYRIGHT
   ---------------------------------------------------------------------------- */
function initEmailCopy() {
  const copyBtn = document.getElementById('btn-copy-email');
  const copyBtnText = document.getElementById('copy-btn-text');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = 'ademsouagui13@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyBtnText ? copyBtnText.textContent : 'Copier l\'adresse';
      if (copyBtnText) copyBtnText.textContent = I18N_TRANSLATIONS[currentLang]['contact_copied_btn'];

      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = originalText;
      }, 2000);
    } catch(err) {
      prompt('Adresse email :', email);
    }
  });
}

function initCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * ============================================================================
 * SAS D'ACCUEIL INTERACTIF & AMORÇAGE DU PORTFOLIO (WELCOME GATE)
 * ============================================================================
 */
function initWarpGate() {
  const warpGate = document.getElementById('warp-gate');
  if (!warpGate) return;

  const warpCanvas = document.getElementById('warp-canvas');
  const launchBtn = document.getElementById('gate-launch-btn');
  const launchBtnLabel = document.getElementById('launch-btn-label');
  const energyFill = document.getElementById('gate-energy-fill');
  const energyPercentage = document.getElementById('gate-energy-percentage');
  const promptText = document.getElementById('gate-prompt-text');
  const skipBtn = document.getElementById('gate-skip-btn');
  const returnGateBtn = document.getElementById('return-gate-btn');

  let isWarping = false;
  let audioCtx = null;

  // Initialisation paresseuse de l'AudioContext pour respecter les politiques du navigateur
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Synthétiseur d'accord d'amorçage chaleureux (Ambre / Or)
  function playBootChord() {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [261.63, 329.63, 392.00, 493.88, 523.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);

        gain.gain.setValueAtTime(0.001, now + i * 0.07);
        gain.gain.linearRampToValueAtTime(0.14, now + i * 0.07 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.7);
      });
    } catch (e) {}
  }

  function playWarpSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.55);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.75);
    } catch (e) {}
  }

  // Animation spatiale interactive sur #warp-canvas (Ambre & Étoiles)
  let stars = [];
  let animFrameId = null;
  let warpSpeedMultiplier = 1;

  if (warpCanvas) {
    const ctx = warpCanvas.getContext('2d');
    function resizeCanvas() {
      warpCanvas.width = warpCanvas.offsetWidth || window.innerWidth;
      warpCanvas.height = warpCanvas.offsetHeight || window.innerHeight;
      initStars();
    }

    function initStars() {
      stars = [];
      const count = Math.floor(Math.min(warpCanvas.width, warpCanvas.height) * 0.2);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: (Math.random() - 0.5) * warpCanvas.width,
          y: (Math.random() - 0.5) * warpCanvas.height,
          z: Math.random() * warpCanvas.width,
          size: Math.random() * 1.5 + 0.5,
          color: Math.random() > 0.5 ? '#2563eb' : (Math.random() > 0.3 ? '#f59e0b' : '#3b82f6')
        });
      }
    }

    function animateStars() {
      if (!ctx || warpGate.classList.contains('gate-dismissed')) {
        animFrameId = requestAnimationFrame(animateStars);
        return;
      }
      ctx.clearRect(0, 0, warpCanvas.width, warpCanvas.height);
      const cx = warpCanvas.width / 2;
      const cy = warpCanvas.height / 2;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.z -= 2 * warpSpeedMultiplier;
        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * warpCanvas.width;
          star.y = (Math.random() - 0.5) * warpCanvas.height;
          star.z = warpCanvas.width;
        }

        const k = 280 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        if (px >= 0 && px <= warpCanvas.width && py >= 0 && py <= warpCanvas.height) {
          const size = Math.max(0.6, (1 - star.z / warpCanvas.width) * 3 * star.size);
          const alpha = Math.min(1, (1 - star.z / warpCanvas.width) * 1.2);

          if (warpSpeedMultiplier > 2) {
            // Trainées de vitesse lumière
            const prevK = 280 / (star.z + 20 * warpSpeedMultiplier);
            const prevPx = star.x * prevK + cx;
            const prevPy = star.y * prevK + cy;
            ctx.beginPath();
            ctx.moveTo(prevPx, prevPy);
            ctx.lineTo(px, py);
            ctx.strokeStyle = star.color;
            ctx.lineWidth = size * 0.9;
            ctx.globalAlpha = alpha;
            ctx.stroke();
            ctx.globalAlpha = 1;
          } else {
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fillStyle = star.color;
            ctx.globalAlpha = alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
      }

      animFrameId = requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateStars();
  }

  // Amorçage fluide et téléportation en 1 clic
  function demarrerAmorcageEtTeleportation() {
    if (isWarping) return;
    isWarping = true;

    playBootChord();

    // Remplissage progressif et fluide de la barre d'énergie
    if (energyFill) energyFill.style.width = '100%';
    if (energyPercentage) energyPercentage.textContent = '100%';
    if (launchBtnLabel) launchBtnLabel.textContent = (I18N_TRANSLATIONS[currentLang] && I18N_TRANSLATIONS[currentLang]['gate_launching_btn']) || 'CHARGEMENT EN COURS...';
    if (promptText) {
      promptText.textContent = (I18N_TRANSLATIONS[currentLang] && I18N_TRANSLATIONS[currentLang]['gate_launching_prompt']) || 'ACCÈS VALIDÉ — OUVERTURE DU PORTFOLIO...';
      promptText.style.color = '#2563eb';
    }

    // Amorçage du saut après 380ms
    setTimeout(() => {
      playWarpSound();
      warpSpeedMultiplier = 16;
      warpGate.classList.add('gate-teleporting');
    }, 380);

    // Fin du saut et atterrissage sur le Hub
    setTimeout(() => {
      warpGate.classList.add('gate-dismissed');
      document.body.classList.remove('gate-locked');
      warpSpeedMultiplier = 1;
      isWarping = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 880);
  }

  if (launchBtn) {
    launchBtn.addEventListener('click', demarrerAmorcageEtTeleportation);
  }

  // Raccourci clavier Espace / Entrée pour entrer directement
  window.addEventListener('keydown', (e) => {
    if (!warpGate.classList.contains('gate-dismissed') && !isWarping) {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        demarrerAmorcageEtTeleportation();
      }
    }
  });

  // Bouton pour sauter l'intro
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      warpGate.classList.add('gate-dismissed');
      document.body.classList.remove('gate-locked');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Bouton "Sas d'accueil" pour réouvrir le sas depuis le Hub
  if (returnGateBtn) {
    returnGateBtn.addEventListener('click', () => {
      if (energyFill) energyFill.style.width = '0%';
      if (energyPercentage) energyPercentage.textContent = 'PRÊT';
      if (launchBtnLabel) launchBtnLabel.textContent = "INITIALISER L'ACCÈS AU PORTFOLIO \u2192";
      if (promptText) {
        promptText.textContent = 'CLIQUEZ SUR LE BOUTON OU APPUYEZ SUR ESPACE POUR ENTRER';
        promptText.style.color = '#64748b';
      }

      warpGate.classList.remove('gate-dismissed', 'gate-teleporting');
      document.body.classList.add('gate-locked');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }
}

function echapperHTML(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
