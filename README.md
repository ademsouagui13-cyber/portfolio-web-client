# Portfolio — Adem Souagui

Projet final du cours **Introduction à la programmation Web client** (UA1 → UA3)
Collège La Cité — Programmation informatique, Ottawa
Étudiant : **Adem Souagui** (2754622)

---

## Liens

- **Site en ligne (GitHub Pages)** : https://ademsouagui13-cyber.github.io/portfolio-web-client/
- **Dépôt GitHub** : https://github.com/ademsouagui13-cyber/portfolio-web-client

---

## Comment ouvrir le projet en local

```bash
git clone https://github.com/ademsouagui13-cyber/portfolio-web-client.git
cd portfolio-web-client
```

Puis ouvrir `index.html` dans le navigateur. Aucune installation, aucun build,
aucune dépendance : le site est du HTML, du CSS et du JavaScript natifs.

Deux pages, dans cet ordre :

1. **`index.html`** — la page d'ouverture : le nom, ce que je fais, et le récit
   qui explique pourquoi mes intérêts partent dans plusieurs directions.
2. **`portfolio.html`** — le portfolio complet (5 sections, projets, contact).

Tous les chemins sont **relatifs** (`css/styles.css`, `js/main.js`,
`projects/...`) pour que le site fonctionne aussi bien en local qu'en ligne sur
GitHub Pages.

### Activer l'envoi du formulaire de contact

Le formulaire a besoin d'une clé pour envoyer réellement un courriel.

1. Ouvrir https://web3forms.com
2. Saisir `ademsouagui13@gmail.com`, valider
3. Recopier la clé reçue par courriel dans `accessKey`, dans
   `js/contact-config.js`

Tant que la clé est vide, le formulaire n'envoie rien : il ouvre un courriel
déjà rempli. Le site ne casse jamais, mais rien n'arrive automatiquement.

---

## Structure

```text
portfolio-web-client/
├── index.html              page d'ouverture : nom, rôle, récit, porte d'entrée
├── portfolio.html          portfolio complet, 5 sections + pied de page
├── css/
│   ├── styles.css          feuille de styles du portfolio (variables, grid, responsive)
│   └── intro.css           feuille de styles de l'ouverture (autonome)
├── js/
│   ├── i18n.js             dictionnaire bilingue FR / EN
│   ├── contact-config.js   clé d'envoi du formulaire (seul fichier à toucher)
│   ├── projets-data.js     données des projets (tableau d'objets)
│   ├── competences-data.js données des compétences (domaines, niveaux, contextes)
│   ├── intro.js            ouverture : thème, ligne de rôle, apparitions
│   └── main.js             logique : DOM, filtres, formulaire, modales, thème
├── assets/
│   ├── CV_Adem.pdf         CV téléchargeable
│   └── images/             portrait
├── logo/
│   └── index.html          quatre pistes de logo, à valider avant installation
├── projects/               démos autonomes (calculatrice, snake, dominos)
├── JOURNAL-IA.md           journal d'usage de l'IA
└── README.md               ce fichier
```

---

## La page d'ouverture (`index.html`)

Une page séparée, volontairement plus calme que le portfolio : ici c'est la
typographie qui travaille, pas les effets. Son rôle est de répondre à une
question que le portfolio ne réglait pas — *pourquoi tant de domaines
différents ?*

| Bloc | Contenu |
|------|---------|
| Ouverture | Nom en deux lignes (lettres animées une par une), ligne de rôle qui tourne, accroche, deux appels à l'action, « Défiler » |
| Récit | « Je n'ai pas un parcours droit. » — quatre paragraphes qui relient réparation, construction et création |
| Piliers | Réparer / Construire / Raconter — trois façons de travailler, pas trois CV |
| Chiffres | 8 projets, 5 langages, 3 démos jouables, 4 langues |
| Porte | Un seul bouton vers `portfolio.html` |

Détails techniques :

- **Aucune dépendance** : `css/intro.css` et `js/intro.js` sont autonomes, la
  page ne charge ni `styles.css` ni `main.js`.
- **Même thème** : la clé `localStorage` `adem-portfolio-theme` est partagée
  avec le portfolio, donc le choix clair/sombre suit d'une page à l'autre.
  Le thème est appliqué par un script dans le `<head>`, avant le premier
  rendu, pour éviter le flash blanc en mode sombre.
- **Sans JavaScript, tout reste lisible** : les apparitions au défilement ne
  s'activent que si `intro.js` a posé la classe `js-reveal` sur `<html>`.
  Testé avec JavaScript désactivé : opacité 1 partout.
- **La ligne de rôle se met en pause** quand l'onglet passe en arrière-plan ou
  quand la ligne sort de l'écran (`IntersectionObserver`).
- **`prefers-reduced-motion`** : plus d'animation de lettres, plus de rotation
  animée, plus d'apparition au défilement.
- Le logo du portfolio renvoie vers `index.html` ; l'ouverture mène au
  portfolio par deux boutons (haut et bas de page).

---

| # | Section | Ancre | Contenu |
|---|---------|-------|---------|
| — | En-tête | — | Panneau flottant : marque, nom, menu 5 liens, compteur de section, sélecteur FR/EN, thème, sommaire mobile |
| 1 | Accueil | `#accueil` | Nom, rôle, accroche, deux appels à l'action, lien CV, fiche technique, portrait |
| 2 | À propos | `#a-propos` | Deux paragraphes + ce que je cherche, formation, expérience, langues |
| 3 | Compétences | `#competences` | 5 domaines, 20 savoir-faire : niveau sur 4 crans + contexte d'usage |
| 4 | Projets | `#projets` | Vitrine des 3 démos, puis 8 projets, filtres, recherche, accordéon |
| 5 | Contact | `#contact` | Courriel, LinkedIn, GitHub, CV, formulaire validé en JS |
| — | Pied de page | — | Nom, mentions, liens, année dynamique |

---

## Ce qui est fait

**HTML**
- Balises sémantiques : `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`.
- Un seul `h1`, hiérarchie de titres continue (`h2` par section, `h3` par carte).
- Formulaire avec `label for`, `required`, `aria-required`, `aria-describedby`.
- `aria-expanded` sur le menu mobile et sur les lignes de projet, `aria-live` sur les messages du formulaire.
- Lien d'évitement (« Aller au contenu ») pour la navigation au clavier.

**CSS**
- Feuille externe unique, variables `:root`, thème clair et sombre.
- CSS Grid pour la mise en page, `clamp()` pour la typographie fluide.
- Base mobile first, puis enrichissements à 400, 560, 700, 860, 1024 et 1120 px.
  Le hero reste sur une colonne jusqu'à 860 px : sur une tablette en portrait,
  deux colonnes serraient trop le nom contre le portrait.
- Thème clair blanc/vert, thème sombre noir/orange. Boutons tactiles de 44 px minimum et champs de 16 px.
- **Fond vivant** sur six couches : quatre aurores en dégradés radiaux qui
  dérivent (26 à 48 s), grille technique masquée en radial, courbes de signal en
  tirets, halo qui suit le curseur et grain de papier en SVG inline. Une seule
  image est dessinée en JavaScript, le champ de courant (voir plus bas).
- **Champ de courant** : cent vingt filaments qui suivent un champ d'angles
  dérivé de deux sinusoïdes croisées, et s'écartent doucement du curseur. Chaque
  filament garde ses trente-quatre derniers points, redessinés à chaque image —
  la version avec estompe par composition alpha coûtait cinquante images par
  seconde à elle seule. Le canvas tourne en demi-résolution puis est étiré en
  CSS : quatre fois moins de pixels et des traits naturellement adoucis. Il vit
  hors de `.ambient`, sinon il forçait une recomposition de tout le fond.
  Un **régulateur** compte les images réellement produites après quatre secondes
  et allège le champ, ou le retire, si la machine ne suit pas.
- Les sections sont semi-transparentes (`color-mix`, variable `--veil`) : le fond
  reste visible sur toute la page, pas seulement dans l'accueil.
- Le fond tourne **en permanence** : il n'y a pas de bouton dans la barre. La
  préférence système `prefers-reduced-motion` l'arrête, et la palette de
  commandes propose de le couper à la main. Il se met en veille quand l'onglet
  est masqué. Version allégée sous 700 px.
- Le halo du curseur est volontairement **petit** : 150 px de rayon, décroissance
  rapide. C'est une tache de lumière, pas un projecteur.
- Le **grain scintille** : six positions par seconde, quatre pixels d'amplitude.
  La texture est vivante sans jamais clignoter.
- Une **vague de lumière** traverse la page en 58 s — un dégradé à sept arrêts
  plutôt qu'un `filter: blur()` plein écran, pour le même résultat à l'œil sans
  le coût.
- Le hero a un **léger relief** : le texte et le portrait glissent de six pixels
  en sens opposés quand la souris traverse l'écran. La propriété `translate` est
  utilisée séparément de `transform` pour ne pas écraser l'animation d'entrée.
- **En-tête flottant** : détaché du bord, avec deux équerres de repérage aux
  angles, une ombre portée et un fond translucide flouté. Il se contracte au
  défilement et le nom s'efface pour ne garder que la marque.
- Indicateur de navigation **magnétique** : une barre qui glisse vers le lien
  actif, suit le survol, puis revient — positionnée par mesure réelle, pas par
  un pourcentage.
- **Compteur de section** (`03 / 05`) mis à jour par `IntersectionObserver`.
- Sommaire mobile **typographique** : grands titres serif numérotés, entrée en
  cascade, panneau opaque sous le panneau flottant.
- **Marque actuelle** : A romain + S italique dans un carré filaire, en Instrument
  Serif — la même composition que le titre du hero (« Adem » romain, « Souagui »
  italique). La favicon reprend le même dessin. Quatre pistes de remplacement
  sont proposées dans `logo/index.html` ; **l'en-tête n'est pas modifié** tant
  qu'aucune n'est approuvée.
- **Portrait** : tirage couleur sur papier crème, filet décalé, lueur chaude en
  `box-shadow` (une ombre ne crée jamais de défilement horizontal, contrairement
  à un pseudo-élément en `inset` négatif). En sombre, un vignettage interne
  empêche le mur clair de la photo de « flasher » sur le noir.
- États `:hover`, `:focus-visible`, `:focus-within` visibles partout.
- `@media (prefers-reduced-motion: reduce)` : toutes les animations sont coupées.

**JavaScript**
- Projets générés dans le DOM depuis `PROJETS_DATA` (tableau d'objets).
- **Compétences générées depuis `COMPETENCES_DATA`** : une seule source de
  vérité, deux langues, cinq domaines et vingt savoir-faire. Chaque savoir-faire
  porte un niveau de 1 à 4 (rendu en quatre crans, jamais en pourcentage) et un
  contexte d'usage — cours, travail, projet personnel. `NIVEAUX` et `CONTEXTES`
  fournissent les libellés, donc traduire la section ne demande pas de retoucher
  le HTML.
- Filtres par catégorie générés automatiquement d'après les données.
- Recherche en direct sur titre, description et technologies.
- Formulaire : `preventDefault()`, validation champ par champ, messages d'erreur dans la page, compteur de caractères, brouillon dans `localStorage`.
- **Envoi réel du formulaire.** Le site est statique, il n'a donc pas de serveur
  pour poster un message. Le formulaire envoie un POST à Web3Forms, qui réexpédie
  le contenu dans la boîte du portfolio. La clé vit dans `js/contact-config.js`,
  un fichier séparé : c'est le seul endroit à modifier pour changer d'adresse ou
  de service. Trois issues sont gérées explicitement — envoyé, service en échec,
  clé absente — et dans les deux derniers cas le texte saisi est conservé et un
  lien `mailto:` déjà rempli est proposé. Le bouton se verrouille pendant
  l'aller-retour (un double clic ne produit qu'une requête) et un
  `AbortController` coupe au bout de 18 s au lieu de laisser tourner.
- Thème et langue mémorisés dans `localStorage`.
- `IntersectionObserver` pour le lien de navigation actif, pour l'apparition des
  blocs (`data-reveal`) et pour les compteurs animés du hero.
- Le parallaxe du fond et le halo du curseur passent par un seul
  `requestAnimationFrame` en attente : rien ne s'empile pendant le défilement.
- L'indicateur de navigation est repositionné au changement de langue, au
  redimensionnement et à chaque changement de section : sa largeur dépend du
  texte, donc elle se mesure.
- Deux modales accessibles : fermeture par `Échap`, clic sur le fond ou bouton, focus piégé dans la boîte de dialogue, focus rendu à l'élément d'origine.
- **Palette de commandes** (`Ctrl+K` / `⌘K`, ou `/` hors d'un champ) : une seule
  surface pour les cinq sections, les huit projets et dix actions — thème,
  langue, CV, copie du courriel, diagnostic, GitHub, LinkedIn, pause du fond,
  retour en haut. Recherche par sous-séquence avec normalisation des accents
  (« citeflux », « competences » et « resume » tombent juste), navigation
  complète au clavier, focus piégé, `aria-activedescendant` et état vide qui
  propose des pistes. Choisir un projet réinitialise les filtres, défile jusqu'à
  sa ligne et l'ouvre.

---

## Envoi du formulaire de contact

Le site est statique (GitHub Pages), donc il n'y a pas de serveur à moi pour
recevoir les messages. Le formulaire envoie le contenu à **FormSubmit.co** :
un service gratuit qui reçoit la requête et la transforme en courriel. Aucun
compte, aucune base de données, aucune cléAPI dans le code.

**Activation (à faire une seule fois)** : FormSubmit envoie un courriel avec un
lien « Activate Form » la première fois qu'on utilise une adresse. Tant que le
lien n'est pas cliqué, les messages ne sont pas transmis. **La réception réelle
à `ademsouagui13@gmail.com` reste à confirmer** : le service a renvoyé une erreur
lors des essais précédents. Le site propose un courriel pré-rempli si l'envoi échoue.

**Ce que fait le JavaScript** (`initFormulaire()`) :

1. Validation locale : nom ≥ 2 caractères, courriel valide, message ≥ 10 caractères.
2. `fetch` en POST vers `https://formsubmit.co/ajax/<mon adresse courriel>`,
   en JSON. Le champ `_replyto` reçoit l'adresse du visiteur : répondre au
   courriel répond directement à la personne.
3. Lecture du **corps JSON** de la réponse, pas seulement du code HTTP.
   FormSubmit peut renvoyer `200` avec `{"success":"false"}` — une chaîne de
   caractères, pas un booléen — quand le formulaire n'est pas activé. Un simple
   `if (response.ok)` afficherait « message envoyé » à tort.
4. Si ça échoue, aucun message n'est perdu : un lien `mailto:` s'ouvre avec le
   nom, l'adresse et le texte déjà remplis.
5. Un champ invisible (piège à robots) est ajouté au formulaire. S'il est
   rempli, l'envoi est ignoré silencieusement.

À l'oral : c'est le seul endroit du projet qui dépasse le HTML/CSS/JS client.
Le service tiers remplace le serveur que je n'ai pas.

---

## Le CV

Le CV n'est plus une version imprimable de la page : c'est **un vrai fichier
PDF** (`assets/CV_Adem.pdf`), téléchargeable depuis deux endroits — un lien
typographique discret sous les appels à l'action du hero, et une ligne « CV »
dans la liste des liens de contact. L'attribut `download` propose un nom de
fichier propre (`CV_Adem_Souagui.pdf`) au lieu de `CV_Adem.pdf`.

La feuille `@media print` a été retirée avec le bouton qui la déclenchait : un
CV tenu à jour dans un fichier vaut mieux qu'une page qui change de forme à
l'impression, et le rendu papier n'était jamais tout à fait le même d'un
navigateur à l'autre.

---

## Bonus implémentés

- Bilingue **FR / EN** sans rechargement (`data-i18n` + dictionnaire).
- Mode **clair / sombre** avec détection de la préférence système.
- **Filtre** de projets + **recherche** instantanée.
- **Accordéon** : chaque projet déplie sa fiche technique.
- **Outils intégrés** : diagnostic navigateur (WebGL, CPU, FPS, stockage) et trois démos jouables (calculatrice, snake, dominos).
- Jauge de progression de lecture intégrée au bord bas du panneau d'en-tête, horloge locale d'Ottawa et retour en haut.
- **Vitrine** en tête de la section Projets : une légende courte (« En direct —
  trois démos jouables, sans rien installer ») puis les trois vignettes, chacune
  avec son lien direct. Elle remplace l'ancien titre « Le labo — à tester », que
  personne ne comprenait.
- Compteurs calculés depuis les projets réels ; pas de statistiques d'expérience inventées.
- Menu mobile refermé par Échap, clic extérieur ou choix d'une section ; menu masqué exclu de la tabulation.

---

## Les trois démos jouables

Elles vivent dans `projects/` et s'ouvrent dans un onglet séparé. Elles gardent
leur habillage papier, leurs filets fins et leur accent bleu. Le changement de
thèmes blanc/vert et noir/orange concerne le portfolio principal ; les démos
restent autonomes avec leur propre CSS et JavaScript.

**Calculatrice** (`projects/calculatrice/`)
Elle est présentée comme une fiche technique imprimée : le ruban de calcul
sort par le haut de la machine et chaque ligne conserve l'expression et son
résultat. Quatre variables suffisent à décrire l'état : valeur affichée,
opérande précédente, opérateur en attente, indicateur de remise à zéro. Le
ruban garde les derniers calculs et survit au rechargement grâce à
`localStorage`. Contrôle clavier complet.

**Snake** (`projects/snake-game/`)
Le plateau est du papier millimétré. La logique avance par pas fixes, le rendu
suit `requestAnimationFrame`, et un accumulateur de temps fait le lien. Le
serpent ne ralentit pas si la machine rame, et il ne saute pas de case sur une
machine rapide. La grille est dessinée **une seule fois** dans un canvas hors
écran, puis recopiée à chaque image : on ne redessine que le serpent et la
nourriture. Les directions passent par une file d'attente de deux entrées, pour
que deux flèches pressées dans le même pas ne s'annulent pas. Trois vitesses
de départ, niveau qui monte tous les cinq points de nourriture, record
conservé, pause, pavé tactile sur mobile.

**Dominos** (`projects/dominos/`)
Adaptation web de mon projet Python : le joueur affronte un adversaire qui
utilise une heuristique — il évalue chaque tuile jouable selon le nombre de
points qu'elle matcherait, et la pose qui maximise son gain. Le journal de
partie retrace chaque coup.

---

## Ce que je dois pouvoir expliquer à l'oral

1. **Le rendu des projets** — `js/main.js`, fonctions `rendreProjets()` et
   `projetsVisibles()`. Les cartes ne sont pas écrites dans le HTML : elles sont
   construites à partir du tableau `PROJETS_DATA` (`js/projets-data.js`), puis
   injectées avec `innerHTML` après passage par `esc()`.
2. **La validation du formulaire** — `initFormulaire()`. `e.preventDefault()`
   bloque l'envoi, trois fonctions valident les champs, `marquer()` ajoute la
   classe `is-invalid` et écrit le message dans le `span` prévu.
3. **Le changement de langue** — `appliquerLangue()`. On parcourt tous les
   éléments `[data-i18n]`, on lit la clé, on remplace le texte. Si la clé manque,
   le français du HTML reste en place.
4. **Le menu mobile** — `initNav()`. Une classe `is-open` sur le `nav`, plus
   `aria-expanded` mis à jour pour les lecteurs d'écran.
5. **Le thème** — `initTheme()`. Un attribut `data-theme` sur `<html>` et des
   variables CSS redéfinies : aucune classe à ajouter sur chaque élément.
6. **La boucle du snake** — `boucle()` dans `projects/snake-game/index.html`.
   Un accumulateur de temps sépare la logique du rendu : `while (accumulateur
   >= intervalle) { pas(); accumulateur -= intervalle; }`.
7. **La file de directions** — `tourner()`. On compare la nouvelle direction au
   dernier sens *prévu*, pas au sens courant, sinon deux flèches rapides peuvent
   provoquer un demi-tour et une collision avec soi-même.
8. **Les compétences** — `rendreCompetences()`. Un `map()` sur
   `COMPETENCES_DATA` produit cinq blocs ; `jauge()` transforme un niveau 1–4 en
   quatre `<i>`, dont les premiers reçoivent la classe `on`. Aucun pourcentage
   n'est calculé, donc aucun n'est faux.

---

## La marque

Le monogramme actuel (A romain, S italique dans un carré filaire) tient dans
l'en-tête, mais il est discret. Quatre pistes de remplacement sont présentées
dans **`logo/index.html`** : monogramme bicolore, tuile pleine, A courbe et S
continu. La page montre chaque piste à 96, 48, 36 et 22 px, dans un faux
en-tête, en thème clair et en thème sombre — parce qu'une marque se juge à sa
taille d'usage, pas agrandie.

Tant qu'aucune piste n'est choisie, **l'en-tête n'est pas modifié**.

---

## Crédits

Police d'affichage : Instrument Serif. Texte : Inter. Métadonnées : JetBrains Mono.
Toutes via Google Fonts. Aucun framework CSS ou JavaScript.
