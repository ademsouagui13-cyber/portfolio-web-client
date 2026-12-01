# Journal d’usage de l’IA : Portfolio (projet final)

- **Étudiant** : Adem Souagui
- **Matricule** : 2754622
- **Rôle professionnel** : Agent Advisor Geek Squad (Best Buy) & Étudiant IT Collège La Cité
- **Cours** : Introduction à la programmation Web client (Collège La Cité)
- **Outils utilisés (noms)** : Google Antigravity / Gemini
- **J’ai utilisé une IA** : oui

---

## Entrées

### Entrée 1 : Architecture du projet & Structure HTML5 Sémantique
- **Date** : 30 novembre 2026
- **Outil** : Antigravity
- **Besoin / prompt (résumé)** : Conception de l'arborescence des fichiers et structuration sémantique complète de la page d'accueil (index.html) répondant aux 7 parties obligatoires du portfolio.
- **Ce que l’IA a proposé** : Une structure de dossiers standard (`css/`, `js/`, `assets/`) et un code HTML utilisant les balises sémantiques (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), des ancres pour la navigation fluide, et un formulaire accessible avec labels et attributs ARIA.
- **Ce que j’ai gardé / modifié / rejeté** : J'ai conservé l'arborescence et l'architecture sémantique. J'ai entièrement adapté les textes de la section "À propos" et des fiches pour qu'ils soient sincères et fidèles à mon profil d'étudiant à La Cité, en y intégrant mes vrais projets (RuleHeist UE5, Dominos Game en Python, POO en Java).
- **Ce que j’ai appris ou vérifié moi-même** : L'importance des balises de repère ARIA (`aria-labelledby`, `aria-describedby` sur les erreurs d'input) et l'imbrication correcte des titres de sections (`h1` unique pour le héros, `h2` pour les sections, `h3` pour les cartes).

### Entrée 2 : Système de Design Noir & Vert Émeraude (Glassmorphism & Cyber)
- **Date** : 30 novembre 2026
- **Outil** : Antigravity
- **Besoin / prompt (résumé)** : Conception d'un thème visuel puissant et percutant en noir profond (`#050806`) et vert émeraude / mint néon (`#00ff88`), avec cartes en verre dépoli, effets lumineux subtils et responsive design complet.
- **Ce que l’IA a proposé** : Une feuille de styles `styles.css` avec variables CSS personnalisées, effets `backdrop-filter: blur()`, grille cyber subtile, et media queries adaptées aux mobiles et tablettes.
- **Ce que j’ai gardé / modifié / rejeté** : J'ai validé la combinaison noir et vert émeraude qui reflète parfaitement mon identité technologique (développeur et technicien Geek Squad). J'ai vérifié la conformité des contrastes de lisibilité WCAG et optimisé le menu hamburger mobile.
- **Ce que j’ai appris ou vérifié moi-même** : La manipulation des variables CSS `:root` modifiables dynamiquement par le DOM et la gestion des micro-interactions de survol (`box-shadow`, `transform`).

### Entrée 3 : Intégration du CV Interactif & Expérience Geek Squad Best Buy
- **Date** : 30 novembre 2026
- **Outil** : Antigravity
- **Besoin / prompt (résumé)** : Intégrer mon véritable CV (incluant mon nouveau rôle d'Agent Advisor chez Best Buy dans le département Geek Squad, mes diplômes et mes compétences linguistiques) de façon interactive et valorisante.
- **Ce que l’IA a proposé** : Une section CV interactive avec système d'onglets (Expériences IT, Diplômes académiques, Langues avec jauges de progression) et fiches d'expérience détaillées.
- **Ce que j’ai gardé / modifié / rejeté** : J'ai validé l'affichage sous forme de timeline chronologique avec puce lumineuse verte. J'ai détaillé mes missions précises chez Geek Squad (accueil client, diagnostic matériel et logiciel, réinstallations d'OS) pour lier étroitement mes compétences techniques et relationnelles.
- **Ce que j’ai appris ou vérifié moi-même** : La structuration d'onglets accessibles en JavaScript pur (`classList.toggle('hidden')`), le stylage de listes sémantiques et la mise en forme de jauges de niveau en CSS pur.

### Entrée 4 : Commutateur Bilingue Instantané (Français / Anglais)
- **Date** : 30 novembre 2026
- **Outil** : Antigravity
- **Besoin / prompt (résumé)** : Créer un sélecteur de langue bilingue FR / EN sur le site sans rechargement de page.
- **Ce que l’IA a proposé** : Un module d'internationalisation `js/i18n.js` avec un dictionnaire de traduction et des attributs `data-i18n` sur les balises HTML.
- **Ce que j’ai gardé / modifié / rejeté** : J'ai validé l'utilisation des attributs `data-i18n` et de `localStorage` pour mémoriser la langue préférée du visiteur. J'ai traduit l'intégralité des sections, placeholders, boutons et alertes.
- **Ce que j’ai appris ou vérifié moi-même** : Comment parcourir une collection d'éléments avec `querySelectorAll('[data-i18n]')` et mettre à jour leur contenu textuel ou HTML sans rafraîchissement réseau.

### Entrée 5 : Le HUD Geek Squad & Cyber Deck (L'élément "Du jamais vu")
- **Date** : 30 novembre 2026
- **Outil** : Antigravity
- **Besoin / prompt (résumé)** : Développer une fonctionnalité inédite et surprenante pour la défense orale qui met en valeur ma double casquette de développeur et d'Agent Advisor Geek Squad.
- **Ce que l’IA a proposé** : Un HUD interactif ("GeekSquad & Dev HUD") accessible via un bouton néon flottant ou la touche **T/H**, comprenant un diagnostic matériel/navigateur en direct (FPS avec `requestAnimationFrame`, résolution, OS, WebGL), une matrice de personnalisation de la couleur d'accent en temps réel, et un terminal CLI complet.
- **Ce que j’ai gardé / modifié / rejeté** : J'ai adoré le concept et j'ai testé chaque onglet. J'ai ajouté des commandes CLI personnalisées (`geeksquad`, `cv`, `lang en`, `lang fr`) pour pouvoir impressionner mon professeur lors de ma démonstration en direct.
- **Ce que j’ai appris ou vérifié moi-même** : Le fonctionnement de `requestAnimationFrame` pour calculer les images par seconde (FPS) en temps réel, la lecture des propriétés de l'objet `window.screen` et `navigator`, et la manipulation de `document.documentElement.style.setProperty()` pour modifier les styles CSS à chaud.

---

## Bilan

- **Parts approximatives** :
  - Idée & conception : 25%
  - Code (HTML / CSS / JS) : 35%
  - Personnalisation, CV, Geek Squad & textes bilingues : 25%
  - Tests en direct dans le navigateur & validation W3C : 15%

- **Sans l’IA, qu’est-ce qui m’aurait pris plus de temps ?**
  La mise en place minutieuse du système d'i18n bilingue (dictionnaire de clés), la gestion du calcul des FPS en temps réel et les variables CSS pour la palette personnalisable du HUD.

- **Qu’est-ce que je sais maintenant expliquer sans l’outil lors de ma présentation orale ?**
  1. **Le HUD de Diagnostic Geek Squad** : Comment `requestAnimationFrame` permet de calculer les FPS en direct, et comment `window.screen` et `navigator.userAgent` sont exploités pour auditer la machine du visiteur en Vanilla JS.
  2. **Le système bilingue FR / EN** : Le fonctionnement de la fonction `definirLangue()` qui itère sur `document.querySelectorAll('[data-i18n]')` pour remplacer instantanément les textes à partir de l'objet `I18N_TRANSLATIONS`.
  3. **La validation du formulaire avec `preventDefault()`** : Comment intercepter la soumission par défaut pour valider les regex d'email et injecter des messages d'erreur ou de succès directement dans le DOM avec mémorisation du brouillon dans `localStorage`.
  4. **L'architecture CSS Noir & Vert Émeraude** : La maîtrise de `backdrop-filter: blur()`, de CSS Grid et des media queries pour assurer un responsive irréprochable sur mobile.
