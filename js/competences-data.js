/* ============================================================================
   COMPETENCES-DATA.JS
   Source unique de la section Compétences, comme PROJETS_DATA pour les projets.
   Chaque domaine porte un niveau (1 à 4) et chaque savoir-faire porte aussi son
   contexte d'usage : cours, travail ou projet personnel.

   Pourquoi un contexte et pas un pourcentage : un « CSS 89 % » ne veut rien
   dire. « CSS — solide, utilisé sur mes projets » se défend devant quelqu'un.
   ============================================================================ */

const NIVEAUX = [
  { n: 1, fr: 'Notions',       en: 'Basics' },
  { n: 2, fr: 'Intermédiaire', en: 'Intermediate' },
  { n: 3, fr: 'Solide',        en: 'Solid' },
  { n: 4, fr: 'Expérimenté',   en: 'Experienced' }
];

const CONTEXTES = [
  { id: 'cours',   fr: 'Cours',   en: 'Course' },
  { id: 'travail', fr: 'Travail', en: 'Work' },
  { id: 'projet',  fr: 'Perso',   en: 'Personal' }
];

const COMPETENCES_DATA = [
  {
    id: 'prog',
    niveau: 3,
    fr: 'Programmation & algorithmes',
    en: 'Programming & algorithms',
    desc_fr: "Structures de données, programmation orientée objet, tests unitaires et séparation des responsabilités.",
    desc_en: 'Data structures, object-oriented programming, unit tests and separation of concerns.',
    items: [
      { fr: 'C++ — POO, pointeurs, références', en: 'C++ — OOP, pointers, references', niveau: 3, ctx: 'cours' },
      { fr: 'Python 3 — algorithmique, unittest', en: 'Python 3 — algorithms, unittest', niveau: 3, ctx: 'cours' },
      { fr: 'Java — héritage, collections', en: 'Java — inheritance, collections', niveau: 3, ctx: 'cours' },
      { fr: 'C# / .NET — SOLID, design patterns', en: 'C# / .NET — SOLID, design patterns', niveau: 3, ctx: 'cours' }
    ]
  },
  {
    id: 'web',
    niveau: 3,
    fr: 'Web client',
    en: 'Client-side web',
    desc_fr: "HTML sémantique, CSS moderne et JavaScript natif. Aucun framework : je préfère comprendre ce que je livre.",
    desc_en: 'Semantic HTML, modern CSS and native JavaScript. No framework: I would rather understand what I ship.',
    items: [
      { fr: 'HTML5 sémantique & accessibilité', en: 'Semantic HTML5 & accessibility', niveau: 3, ctx: 'projet' },
      { fr: 'CSS3 — Grid, Flexbox, responsive, variables', en: 'CSS3 — Grid, Flexbox, responsive, custom properties', niveau: 3, ctx: 'projet' },
      { fr: 'JavaScript ES6+ — DOM, événements, Canvas', en: 'ES6+ JavaScript — DOM, events, Canvas', niveau: 3, ctx: 'projet' },
      { fr: 'Git & GitHub Pages', en: 'Git & GitHub Pages', niveau: 3, ctx: 'projet' }
    ]
  },
  {
    id: 'jeu',
    niveau: 2,
    fr: 'Jeu vidéo & systèmes',
    en: 'Game dev & systems',
    desc_fr: "Gameplay en C++ et Blueprints, administration Linux et bases réseau côté Cisco.",
    desc_en: 'Gameplay in C++ and Blueprints, Linux administration and Cisco networking basics.',
    items: [
      { fr: 'Unreal Engine 5 — C++ & Blueprints', en: 'Unreal Engine 5 — C++ & Blueprints', niveau: 2, ctx: 'projet' },
      { fr: 'Linux — ligne de commande, scripting Bash', en: 'Linux — command line, Bash scripting', niveau: 2, ctx: 'cours' },
      { fr: 'Réseaux — TCP/IP, adressage IPv4', en: 'Networking — TCP/IP, IPv4 addressing', niveau: 2, ctx: 'cours' },
      { fr: 'Visual Studio 2022, IntelliJ, VS Code', en: 'Visual Studio 2022, IntelliJ, VS Code', niveau: 3, ctx: 'projet' }
    ]
  },
  {
    id: 'support',
    niveau: 4,
    fr: 'Matériel & support',
    en: 'Hardware & support',
    desc_fr: "Diagnostic de pannes, remplacement de composants et vulgarisation auprès de clients non techniques.",
    desc_en: 'Fault diagnosis, component replacement and explaining technical issues to non-technical clients.',
    items: [
      { fr: 'Diagnostic PC fixes & portables', en: 'Desktop & laptop diagnostics', niveau: 4, ctx: 'travail' },
      { fr: 'Composants — CPU, GPU, RAM, SSD, alimentation', en: 'Components — CPU, GPU, RAM, SSD, power supply', niveau: 4, ctx: 'travail' },
      { fr: 'Windows 10/11 — dépannage, sauvegarde, réinstallation', en: 'Windows 10/11 — troubleshooting, backup, reinstall', niveau: 4, ctx: 'travail' },
      { fr: 'Service client & vulgarisation technique', en: 'Customer service & technical explanation', niveau: 4, ctx: 'travail' }
    ]
  },
  {
    id: 'creation',
    niveau: 2,
    fr: 'Création & médias',
    en: 'Creation & media',
    desc_fr: "Le versant visuel de mon travail : montage vidéo, illustration vectorielle et création musicale.",
    desc_en: 'The visual side of my work: video editing, vector illustration and music production.',
    items: [
      { fr: 'Montage vidéo — format court, rythme, sous-titres', en: 'Video editing — short form, pacing, subtitles', niveau: 2, ctx: 'projet' },
      { fr: 'Illustration vectorielle — Illustrator', en: 'Vector illustration — Illustrator', niveau: 2, ctx: 'projet' },
      { fr: 'Création musicale — composition, arrangement', en: 'Music production — composition, arrangement', niveau: 2, ctx: 'projet' },
      { fr: 'Direction visuelle — couleur, composition, identité', en: 'Visual direction — colour, composition, identity', niveau: 2, ctx: 'projet' }
    ]
  }
];
