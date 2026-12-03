/* ============================================================================
   PROJETS-DATA.JS
   Source de données unique de la section Projets.
   Le HTML des cartes n'est pas écrit à la main : tout est généré par main.js
   à partir de ce tableau d'objets (UA3 — DOM).
   ============================================================================ */

/* ----------------------------------------------------------------------------
   CATÉGORIES
   L'onglet "Création" est volontairement désactivé tant que les projets
   correspondants ne sont pas renseignés : un onglet vide nuirait au site.
   Pour l'activer, décommenter la ligne et ajouter les projets plus bas.
   ---------------------------------------------------------------------------- */
const CATEGORIES = [
  { id: 'all',      fr: 'Tous',        en: 'All' },
  { id: 'web',      fr: 'Web client',  en: 'Client web' },
  { id: 'logiciel', fr: 'Logiciel',    en: 'Software' },
  { id: 'gamedev',  fr: 'Jeu vidéo',   en: 'Game dev' }
  // { id: 'creation', fr: 'Création', en: 'Creative' }
];

const PROJETS_DATA = [

  /* ---------------------------------------------------------------- WEB ---- */
  {
    id: 'calculatrice',
    cat: 'web',
    annee: '2026',
    titre_fr: 'Calculatrice interactive',
    titre_en: 'Interactive calculator',
    desc_fr: "Calculatrice en JavaScript natif : opérations chaînées, contrôle complet au clavier, gestion des décimales et fonctions racine carrée et inverse.",
    desc_en: 'Calculator built in native JavaScript: chained operations, full keyboard control, decimal handling, square root and inverse functions.',
    tech: ['JavaScript ES6+', 'DOM Events', 'CSS Grid', 'Clavier'],
    demo: 'projects/calculatrice/index.html',
    github: 'https://github.com/ademsouagui13-cyber/portfolio-web-client/tree/main/projects/calculatrice',
    statut_fr: 'Démo en direct',
    statut_en: 'Live demo'
  },
  {
    id: 'portfolio',
    cat: 'web',
    annee: '2026',
    titre_fr: 'Ce portfolio',
    titre_en: 'This portfolio',
    desc_fr: "Le site que vous lisez. HTML, CSS et JavaScript écrits à la main, sans framework : projets générés depuis un tableau d'objets, filtres, recherche, validation de formulaire et thème clair/sombre.",
    desc_en: 'The site you are reading. Hand-written HTML, CSS and JavaScript, no framework: projects rendered from a data array, filters, search, form validation and light/dark theme.',
    tech: ['HTML5', 'CSS3', 'JavaScript ES6+', 'DOM', 'localStorage'],
    github: 'https://github.com/ademsouagui13-cyber/portfolio-web-client',
    statut_fr: 'Projet final UA3',
    statut_en: 'Final UA3 project'
  },
  {
    id: 'club-photo',
    cat: 'web',
    annee: '2026',
    titre_fr: 'Club photo La Cité',
    titre_en: 'La Cité photo club',
    desc_fr: "Site multipage réalisé en laboratoire : structure HTML5 sémantique, formulaire d'inscription accessible et page de confirmation.",
    desc_en: 'Multi-page lab project: semantic HTML5 structure, accessible registration form and confirmation page.',
    tech: ['HTML5 sémantique', 'Formulaires', 'Accessibilité'],
    github: 'https://github.com/ademsouagui13-cyber/club-photo-web-lacite',
    statut_fr: 'Laboratoire',
    statut_en: 'Lab'
  },

  /* ----------------------------------------------------------- LOGICIEL ---- */
  {
    id: 'dominos',
    cat: 'logiciel',
    annee: '2026',
    titre_fr: 'Dominos et IA adverse',
    titre_en: 'Dominoes and opponent AI',
    desc_fr: "Moteur de dominos en Python avec une IA à quatre niveaux et des tests unitaires, accompagné d'une version jouable dans le navigateur.",
    desc_en: 'Dominoes engine in Python with a four-level AI and unit tests, plus a browser-playable version.',
    tech: ['Python 3', 'Algorithmique', 'unittest', 'JavaScript'],
    demo: 'projects/dominos/index.html',
    github: 'https://github.com/ademsouagui13-cyber/dominos-game',
    statut_fr: 'Jouable + code Python',
    statut_en: 'Playable + Python source'
  },
  {
    id: 'citeflux',
    cat: 'logiciel',
    annee: '2026',
    titre_fr: 'CitéFlux — mobilité urbaine',
    titre_en: 'CitéFlux — urban mobility',
    desc_fr: "Application C# (.NET) construite autour des principes SOLID : hiérarchie de véhicules, stratégies de tarification interchangeables et douze tests unitaires.",
    desc_en: 'C# (.NET) application built around SOLID principles: vehicle hierarchy, interchangeable pricing strategies and twelve unit tests.',
    tech: ['C# / .NET', 'POO', 'SOLID', 'xUnit'],
    github: 'https://github.com/ademsouagui13-cyber/citeflux-gestion-mobilite',
    statut_fr: '12 tests sur 12',
    statut_en: '12 of 12 tests passing'
  },
  {
    id: 'benchmark',
    cat: 'logiciel',
    annee: '2026',
    titre_fr: 'Inspecteur système',
    titre_en: 'System inspector',
    desc_fr: "Outil de diagnostic intégré à ce site : détection du GPU via WebGL, stress test CPU, mesure réelle des FPS et vérification du stockage local.",
    desc_en: 'Diagnostic tool built into this site: GPU detection through WebGL, CPU stress test, real FPS measurement and local storage check.',
    tech: ['JavaScript ES6+', 'WebGL', 'Canvas', 'Performance API'],
    action: 'benchmark',
    github: 'https://github.com/ademsouagui13-cyber/portfolio-web-client/blob/main/js/main.js',
    statut_fr: 'Outil interactif',
    statut_en: 'Interactive tool'
  },

  /* ----------------------------------------------------------- JEU VIDÉO ---- */
  {
    id: 'ruleheist',
    cat: 'gamedev',
    annee: '2026',
    titre_fr: 'RuleHeist / TheStartOfGreatness',
    titre_en: 'RuleHeist / TheStartOfGreatness',
    desc_fr: "Jeu d'exploration et de survie en labyrinthe procédural sous Unreal Engine 5. Génération par seed, gestion du bruit, IA de perception et checkpoints tactiques.",
    desc_en: 'Procedural maze exploration and survival game in Unreal Engine 5. Seed-based generation, noise management, perception AI and tactical checkpoints.',
    tech: ['Unreal Engine 5', 'C++', 'Blueprints', 'DataTables'],
    github: 'https://github.com/ademsouagui13-cyber/ruleheist-mazecore-ue5',
    action: 'details',
    statut_fr: 'En développement',
    statut_en: 'In development',
    details: {
      sub_fr: 'Unreal Engine 5 — projet personnel',
      sub_en: 'Unreal Engine 5 — personal project',
      status_fr: 'En cours de développement',
      status_en: 'In development',
      concept_fr: "Chaque partie génère un labyrinthe différent. Le joueur doit s'orienter, gérer un équipement limité, contrôler le bruit qu'il produit pour ne pas alerter les ennemis, éviter les pièges et placer un nombre restreint de checkpoints avant d'atteindre la sortie.",
      concept_en: 'Every run generates a different maze. The player must navigate, manage limited gear, control the noise they produce to avoid alerting enemies, dodge traps and place a limited number of checkpoints before reaching the exit.',
      arch_fr: "L'architecture C++ sépare les systèmes critiques : génération et validation du labyrinthe par seed, contrôleurs de perception des ennemis, composants de bruit et de durabilité, interfaces d'interaction, et profils de difficulté pilotés par DataTables.",
      arch_en: 'The C++ architecture separates critical systems: seed-based maze generation and validation, enemy perception controllers, noise and durability components, interaction interfaces, and difficulty profiles driven by DataTables.',
      progress_fr: "Les fondations C++ sont en place : génération procédurale, validation, déplacement du personnage, checkpoints, émission de bruit et conditions de victoire. Le travail en cours porte sur l'équilibrage du gameplay, l'IA ennemie et le HUD.",
      progress_en: 'The C++ foundations are in place: procedural generation, validation, character movement, checkpoints, noise emission and victory conditions. Ongoing work covers gameplay balance, enemy AI and the HUD.'
    }
  },
  {
    id: 'snake',
    cat: 'gamedev',
    annee: '2026',
    titre_fr: 'Snake arcade',
    titre_en: 'Snake arcade',
    desc_fr: "Jeu d'arcade en Canvas 2D : boucle de jeu régulière, collisions sur grille, vitesse progressive, contrôles clavier et tactiles, meilleur score conservé.",
    desc_en: 'Arcade game on Canvas 2D: steady game loop, grid collisions, progressive speed, keyboard and touch controls, persistent high score.',
    tech: ['Canvas 2D', 'JavaScript ES6+', 'Game loop', 'localStorage'],
    demo: 'projects/snake-game/index.html',
    github: 'https://github.com/ademsouagui13-cyber/portfolio-web-client/tree/main/projects/snake-game',
    statut_fr: 'Jouable en direct',
    statut_en: 'Playable live'
  }

  /* --------------------------------------------------------- CRÉATION ------
     À compléter. Modèle d'entrée à dupliquer ici, puis décommenter la
     catégorie "creation" tout en haut du fichier.

  {
    id: 'mon-projet',
    cat: 'creation',
    annee: '2026',
    titre_fr: '',
    titre_en: '',
    desc_fr: '',
    desc_en: '',
    tech: [''],
    lien: '',            // lien externe (vidéo, galerie, morceau)
    lienLabel_fr: 'Voir',
    lienLabel_en: 'View',
    statut_fr: '',
    statut_en: ''
  }

  ------------------------------------------------------------------------- */
];
