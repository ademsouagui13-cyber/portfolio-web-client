# Journal d'usage de l'IA : Portfolio (projet final)

- **Étudiant** : Adem Souagui (2754622)
- **Cours** : Introduction à la programmation Web client — Collège La Cité
- **Outils utilisés** : Google Antigravity (Gemini), puis un assistant IA en
  conversation pour la refonte
- **J'ai utilisé une IA** : oui

---

## Entrées

### Entrée 1 — Structure du projet et squelette HTML

- **Date** : 30 novembre 2026
- **Outil** : Google Antigravity (Gemini)
- **Besoin** : partir d'une base propre pour le projet final : arborescence de
  fichiers, page unique avec navigation par ancres, formulaire accessible.
- **Ce que l'IA a proposé** : l'arborescence `index.html` / `css` / `js` /
  `assets`, une page avec `header`, `main`, `section`, `footer`, des ancres et un
  formulaire avec `label for` et attributs ARIA.
- **Ce que j'ai gardé / modifié / rejeté** : gardé l'arborescence et la
  structure sémantique. Réécrit tous les textes : l'IA proposait des
  paragraphes génériques (« passionné par le numérique »), je les ai remplacés
  par mon parcours réel (La Cité, Geek Squad, Béjaïa).
- **Ce que j'ai appris / vérifié** : un seul `h1` par page, et l'imbrication
  `h1` → `h2` → `h3`. J'ai vérifié la hiérarchie au validateur W3C.

### Entrée 2 — Première direction visuelle

- **Date** : 30 novembre 2026
- **Outil** : Google Antigravity (Gemini)
- **Besoin** : un thème sombre « tech » avec un accent vert, des cartes en verre
  dépoli et un écran d'accueil animé.
- **Ce que l'IA a proposé** : une feuille de styles avec variables CSS,
  `backdrop-filter: blur()`, un canvas d'étoiles et un « sas d'accueil » avec
  bouton d'entrée.
- **Ce que j'ai gardé / modifié / rejeté** : **rejeté après relecture.** Le sas
  d'accueil obligeait le visiteur à cliquer avant de savoir qui j'étais, ce qui
  va contre la consigne (« comprendre le profil en moins d'une minute »). Le son
  joué à l'entrée était aussi une mauvaise idée en présentation.
- **Ce que j'ai appris / vérifié** : `backdrop-filter` coûte cher en performance
  sur un portable ; deux canvas animés en permanence font chauffer la machine.

### Entrée 3 — Refonte de la direction visuelle

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : repartir sur une direction plus professionnelle et surtout plus
  originale — quelque chose que les autres étudiants ne rendent pas — sans
  perdre ce qui fonctionnait déjà.
- **Ce que l'IA a proposé** : traiter le portfolio comme un **dossier technique
  imprimé** : typographie éditoriale (serif d'affichage + Inter + mono pour les
  métadonnées), filets fins d'un pixel, sections numérotées, un seul accent
  bleu, portrait présenté comme une planche avec légende « FIG. 01 ».
- **Ce que j'ai gardé / modifié / rejeté** : gardé le principe. J'ai fait
  supprimer le sas d'accueil, le son et le second canvas. J'ai réduit la palette
  à une seule couleur d'accent. J'ai demandé que le portrait soit recadré en
  format 4/5 au lieu d'un carré, plus proche d'un portrait de magazine.
- **Ce que j'ai appris / vérifié** : la différence entre `max-width` et
  `grid-template-columns: minmax(0, 1fr)` pour empêcher un enfant de forcer la
  largeur de la grille. Et que `mix-blend-mode: multiply` fait disparaître le
  fond blanc d'une photo sur un fond clair — donc il faut le désactiver en thème
  sombre.

### Entrée 4 — Projets générés en JavaScript

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : respecter l'exigence de l'UA3 (tableau d'objets + affichage dans
  le DOM) et ajouter un filtre par catégorie.
- **Ce que l'IA a proposé** : un tableau `PROJETS_DATA` avec un objet par projet
  (titre FR/EN, description, technologies, liens) et une fonction
  `rendreProjets()` qui construit le HTML des lignes, plus `projetsVisibles()`
  pour le filtrage et la recherche.
- **Ce que j'ai gardé / modifié / rejeté** : gardé le principe, modifié la
  présentation (lignes dépliables au lieu d'une grille de cartes, plus sobre).
  Ajouté moi-même une fonction `esc()` pour échapper les chaînes avant
  `innerHTML`, après avoir compris le risque d'injection.
- **Ce que j'ai appris / vérifié** : différence entre `textContent` et
  `innerHTML` ; pourquoi `join('')` est nécessaire après un `map()` ; et qu'un
  `role="tab"` sans `tabpanel` associé est une mauvaise pratique ARIA — j'ai donc
  utilisé `aria-pressed` à la place.

### Entrée 5 — Formulaire de contact

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : validation côté client sans rechargement, avec messages visibles.
- **Ce que l'IA a proposé** : `e.preventDefault()`, une expression régulière pour
  le courriel, une fonction `marquer()` qui ajoute une classe d'erreur et écrit
  le message dans un `span`, plus un brouillon dans `localStorage`.
- **Ce que j'ai gardé / modifié / rejeté** : gardé la validation et le brouillon.
  **Modifié** le message de succès : l'IA affichait « message envoyé » même quand
  la requête réseau échouait. J'ai fait ajouter une branche qui affiche l'adresse
  courriel en clair si l'envoi automatique ne passe pas — je ne veux pas annoncer
  quelque chose de faux à un recruteur.
- **Ce que j'ai appris / vérifié** : `novalidate` sur le formulaire pour prendre
  la main sur la validation, et l'intérêt de `aria-describedby` pour relier
  chaque champ à son message d'erreur.

### Entrée 6 — Bilingue et thème

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : un sélecteur FR / EN et un mode clair / sombre, mémorisés.
- **Ce que l'IA a proposé** : un dictionnaire `I18N_TRANSLATIONS` et des
  attributs `data-i18n` sur les éléments à traduire ; un attribut `data-theme`
  sur `<html>` avec deux jeux de variables CSS.
- **Ce que j'ai gardé / modifié / rejeté** : gardé les deux. Ajouté un garde-fou :
  si une clé de traduction manque, le texte français écrit dans le HTML reste en
  place, pour éviter les zones vides.
- **Ce que j'ai appris / vérifié** : `document.documentElement` plutôt que
  `body` pour l'attribut de thème (les variables restent accessibles partout) ;
  et `matchMedia('(prefers-color-scheme: dark)')` pour respecter le réglage du
  visiteur au premier chargement.

### Entrée 7 — Refonte des deux démos (calculatrice et snake)

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : les deux démos étaient sombres, avec un accent ambre, des coins
  arrondis et des ombres lumineuses. Ça ressemblait à ce que produit une IA par
  défaut, pas à un travail personnel. Je voulais qu'un visiteur ne puisse pas
  deviner comment elles ont été faites.
- **Ce que l'IA a proposé** : garder le contenu, jeter l'habillage, et traiter
  chaque démo comme un document imprimé — papier, filets d'un pixel, chiffres en
  monospace, une seule couleur d'accent. Calculatrice en fiche technique avec un
  ruban de calculs qui sort de la machine ; snake sur un plateau en papier
  millimétré.
- **Ce que j'ai gardé / modifié / rejeté** : gardé la direction. **Supprimé** le
  son du snake et son bouton (le Web Audio était un des signes qui trahissaient
  l'outil, et c'est un risque en présentation). **Supprimé** aussi les badges
  arrondis, les ombres et le dégradé de fond. J'ai demandé que les couleurs
  passent par des variables CSS pour pouvoir les changer sans tout réécrire.
- **Ce que j'ai appris / vérifié** : qu'un séparateur de milliers en police
  monospace est trop large à grande taille (il faut resserrer l'espace
  soi-même) ; et qu'une file d'attente de directions est nécessaire, sinon deux
  flèches pressées dans le même pas provoquent un demi-tour.

### Entrée 8 — Harmonisation de la troisième démo (dominos)

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : en refaisant les deux démos précédentes, j'ai réalisé que la
  troisième — les dominos — gardait l'ancienne esthétique sombre à accent
  ambre. Elle est pourtant liée depuis le portfolio : un correcteur qui clique
  dessus voit deux directions différentes dans le même site. Il fallait soit
  la refaire entièrement, soit la réharmoniser.
- **Ce que l'IA a proposé** : ne pas toucher au jeu — c'est une adaptation de
  mon projet Python, avec un adversaire heuristique, et son code fonctionne.
  Changer uniquement les valeurs de couleur, la police et les arrondis, pour
  qu'elle rejoigne la famille papier des deux autres.
- **Ce que j'ai gardé / modifié / rejeté** : gardé toute la logique et la
  structure. Modifié les variables de couleur d'un coup (le fond sombre et
  l'ambre sont remplacés par du papier et du bleu), et remplacé les coins
  arrondis par des angles droits. Rejeté l'idée de refaire la mise en page
  entière : elle est correcte, et le But de l'exercice était le style, pas le
  jeu.
- **Ce que j'ai appris / vérifié** : qu'un changement de palette doit se faire
  sur les variables CSS d'abord, sinon on laisse des surfaces sombres
  « codées en dur » qui rendent le texte illisible (c'est ce qui est arrivé
  aux cartes de score et au journal de partie, que j'avais oubliés de
  corriger). J'ai dû relire le CSS ligne par ligne après le changement.

### Entrée 9 — Rendre le formulaire réellement fonctionnel

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : le formulaire validait bien les champs, mais le message ne
  parvenait pas à mon adresse. Je voulais qu'un vrai visiteur puisse m'écrire
  sans que j'aie de serveur à héberger.
- **Ce que l'IA a proposé** : garder FormSubmit.co, déjà branché dans le code.
  C'est gratuit, sans compte et ça marche avec GitHub Pages. Elle m'a expliqué
  qu'il fallait d'abord cliquer une fois sur le lien « Activate Form » envoyé
  par courriel — sans ça, FormSubmit garde les messages.
- **Ce que j'ai gardé / modifié / rejeté** : gardé le service et la validation
  locale. Modifié la gestion de la réponse : le code regardait seulement
  `response.ok`, or FormSubmit renvoie parfois `200` avec
  `{"success":"false"}` — en texte, pas en booléen. J'ai aussi ajouté
  `_replyto`, un champ piège à robots et un lien `mailto:` pré-rempli en cas
  d'échec, pour ne jamais perdre le message. Rejeté l'idée de changer de
  service : le problème venait de l'activation et de la lecture de la réponse.
- **Ce que j'ai appris / vérifié** : qu'un code HTTP 200 ne veut pas dire que
  l'action a réussi — il faut lire le corps. Et que `"false"` en chaîne est
  vrai en JavaScript, donc `data.success` seul aurait affiché « envoyé » à
  tort. J'ai testé six réponses différentes dans le navigateur : succès,
  erreur JSON, erreur réseau, piège rempli, `success:"false"` et
  `success:"true"`.

### Entrée 10 — Mobile first et identité vert/orange

- **Date** : 2 décembre 2026
- **Demande** : garder ma base, prendre les idées utiles du portfolio du prof sans copier sa mise en page, adapter le site aux téléphones et tablettes. Je voulais du blanc et vert en mode clair, du noir et orange en mode sombre, avec un fond vivant.
- **Changements proposés et réalisés avec assistance** : CSS construit depuis la version téléphone, colonnes ajoutées sur les écrans plus larges, boutons de 44 px et champs de 16 px. Le parcours est présenté en chronologie. Le labo donne accès aux trois démos sans devoir ouvrir une fiche. Les compteurs viennent des données réelles.
- **Direction retenue** : garder les titres serif et les filets du carnet technique. Ne pas copier les services du prof, ses années d'expérience ou ses pourcentages. Le fond utilise des courbes SVG et des animations CSS, pas un second Canvas lourd.
- **Accessibilité prévue** : bouton pause, préférence système de mouvement réduit, Échap pour le menu mobile, liens masqués retirés de la tabulation et libellés des contrôles en FR/EN.
- **Point encore ouvert** : la réception des messages par FormSubmit reste non confirmée. Le code refuse les fausses réponses de succès et garde un lien vers un courriel pré-rempli.
- **À comprendre pour l'oral** : les media queries `min-width`, `matchMedia`, le rôle de `inert`, les variables de couleur et la différence entre un service qui accepte une requête et un courriel effectivement reçu.

### Entrée 11 — Fond vivant, paliers tablette et version imprimable

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : le fond était presque invisible. Les sections étaient opaques
  à 96 %, donc les courbes et la grille ne se voyaient que dans l'accueil. Je
  voulais que le fond vive sur toute la page, sans que le texte devienne
  pénible à lire. Je voulais aussi un vrai palier tablette, et une version que
  je peux envoyer en PDF à un employeur.
- **Ce que l'IA a proposé** : cinq couches empilées — quatre aurores en
  dégradés radiaux qui dérivent lentement, la grille technique masquée en
  dégradé radial, les courbes de signal en tirets, un halo qui suit le curseur,
  et un grain de papier en SVG. Les sections deviennent semi-transparentes
  (`color-mix`) pour laisser passer le fond. Plus : apparition des blocs au
  défilement, compteurs animés, découpage Formation / Expérience, et une
  feuille `@media print` pour le CV.
- **Ce que j'ai gardé / modifié / rejeté** : gardé les cinq couches, mais
  **rejeté le portrait en duotone orange** que l'IA avait essayé pour le mode
  sombre : le blanc de la photo devenait orange vif et le visage virait au faux
  bronzage. J'ai préféré garder la photo naturelle et ajouter un vignettage
  interne, pour qu'elle se lise comme un tirage posé sur du noir. J'ai aussi
  fait remonter le passage à deux colonnes de 700 à 860 px : à 768 px, le nom
  touchait presque le portrait. Et j'ai limité le fond sur téléphone
  (`will-change` désactivé, une aurore en moins, grain sans fusion) pour ne pas
  chauffer la machine pour rien.
- **Ce que j'ai appris / vérifié** : qu'une animation de `transform` sur un
  dégradé radial coûte bien moins cher qu'un `filter: blur()`, parce que le
  navigateur peut compositer le calque au lieu de le repeindre. Que
  `mix-blend-mode: luminosity` ne donne pas un duotone plat : il garde la
  luminance de la photo, donc un fond blanc reste clair — d'où le rejet. Et que
  `color-mix()` accepte une variable en pourcentage, ce qui permet de régler
  l'opacité des sections depuis une seule valeur (`--veil`).
- **Vérifié dans le navigateur** : dix combinaisons (5 largeurs × 2 thèmes),
  aucun débordement horizontal, aucune erreur en console, menu mobile, filtre,
  accordéon, bascule FR/EN et bascule de thème testés. Le rendu imprimé a été
  relu en PDF avant d'être gardé.

### Entrée 12 — L'en-tête comme un instrument, pas comme un bandeau

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : la barre du haut était correcte mais banale : un bandeau collé au
  bord, un soulignement qui apparaissait sous le lien actif. Je voulais un objet
  qu'on remarque, qui réagisse au défilement, sans tomber dans le gadget.
- **Ce que l'IA a proposé** : détacher l'en-tête du bord de la fenêtre pour en
  faire un panneau flottant, avec deux équerres de repérage aux angles, la jauge
  de lecture déplacée du haut de l'écran vers le bord bas du panneau, un
  indicateur qui glisse d'un lien à l'autre, un compteur de section « 03 / 05 »,
  et un sommaire typographique numéroté à la place du menu sur téléphone.
- **Ce que j'ai gardé / modifié / rejeté** : gardé l'ensemble. **Modifié** deux
  choses après essai : le panneau du sommaire était translucide, on lisait la
  page au travers — il est devenu opaque ; et le panneau touchait les bords de
  l'écran à 1120 px, donc je lui ai donné une marge latérale de 12 px pour qu'il
  flotte vraiment. **Rejeté** l'idée de rétrécir le panneau en largeur au
  défilement : les liens se replacent, et l'indicateur mesuré avant le
  changement se retrouve décalé.
- **Ce que j'ai appris / vérifié** : que l'indicateur doit être positionné par
  **mesure** (`getBoundingClientRect`) et non par un calcul de pourcentage, sinon
  il se décale dès que la langue change et que les libellés changent de largeur.
  Que `backdrop-filter` sur un parent crée un bloc conteneur : un enfant en
  `position: fixed` s'y accroche au lieu de la fenêtre — d'où le sommaire en
  panneau absolu et non en plein écran. Et qu'un `<span>` ne peut pas être
  enfant direct d'un `<ul>` : l'indicateur est donc dans le `<nav>`.
- **Vérifié dans le navigateur** : quatorze largeurs de 320 à 1920 px, aucun
  débordement, aucun chevauchement entre le bloc nom et les outils. Survol,
  retour au lien actif, état contracté, compteur et ouverture du sommaire
  testés un par un.

### Entrée 13 — Le monogramme

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : remplacer les deux lettres « AS » posées dans un carré par une
  vraie marque, propre et professionnelle, lisible à 36 px.
- **Ce que l'IA a proposé** : une quinzaine de pistes, rendues à la taille réelle
  puis agrandies pour être jugées — monogrammes filaires dessinés en SVG
  (A et S tracés au trait), A plein, A évidé, A seul, monogramme empilé avec
  filet, initiales serrées, et trois traitements typographiques du S (romain,
  italique, monospace).
- **Ce que j'ai gardé / modifié / rejeté** : **rejeté** tous les monogrammes
  dessinés à la main. À 36 px, un A et un S tracés au trait se transforment en
  pâté : le trait du S devient un gribouillis et le triangle du A ressemble à
  une tente. **Rejeté** aussi le A seul, pourtant le plus lisible : il perd
  l'initiale du prénom. **Gardé** la piste typographique, et retenu le S en
  *italique* plutôt qu'en romain ou en monospace : c'est le même geste que le
  hero, où « Adem » est en romain et « Souagui » en italique. Le logo répète
  donc la composition du titre au lieu d'inventer un langage parallèle.
- **Ce que j'ai appris / vérifié** : qu'une marque doit être jugée à sa taille
  d'usage, pas en grand — plusieurs pistes séduisantes à 110 px étaient
  illisibles à 36 px. Que `align-items: baseline` centre les lettres sur leur
  ligne de base mais pas optiquement : le monogramme descendait de 2,5 px dans
  son carré, et il a fallu le remonter à la main. Et que l'italique déborde
  légèrement sous la ligne de base, ce qui est normal mais se voit.
- **Vérifié dans le navigateur** : rendu à 1x et à 6x, en clair et en sombre, à
  320, 390, 768, 1120 et 1440 px. La favicon reprend le même monogramme pour que
  l'onglet et l'en-tête racontent la même chose.

### Entrée 14 — Compétences, CV et photo

- **Date** : 2 décembre 2026
- **Outil** : assistant IA en conversation
- **Besoin** : quatre demandes d'un coup. (1) La section Compétences ne met pas
  mes vraies compétences en valeur. (2) Le bouton pause du fond disparaît, le
  fond reste vivant en permanence. (3) Le halo qui suit le curseur est bien trop
  grand. (4) Le changement de langue doit toucher **tout** le texte. Et deux
  ajouts : une vitrine claire à la place du « labo — à tester » que personne ne
  comprenait, un CV téléchargeable au lieu de la version imprimable, et une
  photo plus naturelle.
- **Ce que l'IA a proposé** : de sortir les compétences du HTML pour les mettre
  dans un fichier de données (`js/competences-data.js`), sur le modèle de
  `PROJETS_DATA` : cinq domaines, quatre savoir-faire par domaine, un niveau de
  1 à 4 et un **contexte d'usage** (cours / travail / perso) par savoir-faire.
  Rendu en JavaScript, donc bilingue par construction. Pour le reste : suppression
  du bouton pause et de la feuille `@media print`, halo ramené de 620 px à
  150 px de rayon, lien de téléchargement du CV en typographie discrète, photo
  désaturée à 12 % remplacée par un tirage couleur sur papier crème.
- **Ce que j'ai gardé / modifié / rejeté** : **gardé** l'idée du contexte
  d'usage, mais **rejeté** les pourcentages — un « CSS 89 % » ne veut rien dire,
  quatre crans veulent dire quelque chose. **Modifié** les étiquettes de contexte
  après les avoir vues à l'écran : « Projet perso » prenait la moitié de la
  largeur d'une ligne sur téléphone, remplacé par « Perso », et seule la pastille
  « Travail » garde un cadre — c'est la différence entre « vu en cours » et
  « fait tous les jours au comptoir », c'est elle qui doit ressortir. **Rejeté**
  un cadrage de la photo trop serré : on aurait dit un égoportrait. **Gardé** le
  lien CV, mais en petit sous les deux boutons, pas en troisième bouton.
- **Ce que j'ai appris / vérifié** : qu'une section « compétences » honnête
  n'a pas besoin de barres de progression mais d'un **lieu** — où la compétence
  a été travaillée. Que `color-mix()` permet de teinter un filet à partir de la
  couleur d'accent sans écrire deux valeurs. Qu'un `box-shadow` ne crée jamais
  de défilement horizontal alors qu'un pseudo-élément en `inset` négatif, oui :
  la lueur derrière la photo débordait de 19 px sur téléphone, elle est passée
  en ombre. Et que supprimer une fonctionnalité (l'impression) demande aussi de
  supprimer ses clés de traduction, ses styles et son bouton, sinon il en reste
  toujours un morceau.
- **Vérifié dans le navigateur** : captures automatisées à 320, 390, 768, 1440
  et 1920 px, dans les deux thèmes, avec mesure du débordement horizontal
  (0 px partout). Passage en anglais avec un script qui relève les nœuds de
  texte encore en français : il n'en reste que deux, et ce sont des noms propres
  (« La Cité photo club », « CitéFlux »). Les quatre pistes de logo sont
  présentées dans `logo/index.html`, **sans toucher à l'en-tête** tant qu'aucune
  n'est approuvée.

---

## Bilan

**Parts approximatives**

- Idée, choix de direction et textes personnels : 30 %
- Code HTML / CSS / JS : 35 %
- Relecture, corrections et tests dans le navigateur : 25 %
- Journal, README et préparation de l'oral : 10 %

**Sans l'IA, qu'est-ce qui m'aurait pris plus de temps ?**
Le système bilingue (un dictionnaire de plus de cent clés, avec la double version
de chaque texte) et la mise au point du rendu des projets en JavaScript. Le CSS
aussi : trouver une direction cohérente, avec une échelle typographique qui tient
sur mobile, m'aurait pris plusieurs soirées d'essais.

**Ce que je sais maintenant expliquer sans l'outil**

1. Comment une ligne de projet est construite : `PROJETS_DATA` → `map()` →
   `innerHTML`, avec `esc()` pour échapper les chaînes.
2. Pourquoi `preventDefault()` est indispensable dans un formulaire validé en JS,
   et comment les messages d'erreur remontent dans le DOM.
3. Comment fonctionne le changement de langue par attributs `data-i18n` et
   pourquoi `localStorage` garde le choix d'une visite à l'autre.
4. Comment `data-theme` sur `<html>` change tout le site en redéfinissant des
   variables CSS, sans toucher au HTML.
5. Pourquoi le site n'utilise aucun framework : je dois pouvoir lire, modifier et
   défendre chaque ligne devant la classe.
