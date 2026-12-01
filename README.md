# Portfolio Professionnel — Adem Souagui
### Développeur Web Client & Agent Advisor Geek Squad (Best Buy)

Projet final du cours **Introduction à la programmation Web client (UA1 → UA3)**  
Collège La Cité — Programme de Programmation Informatique (Ottawa)  
**Étudiant :** Adem Souagui (Matricule : 2754622)  
**Poste Actuel :** Agent Advisor — Best Buy Canada (Département Geek Squad)

---

## 🌐 Liens de Consultation & Dépôt

* **Site en ligne (GitHub Pages) :** [https://ademsouagui13-cyber.github.io/portfolio-web-client/](https://ademsouagui13-cyber.github.io/portfolio-web-client/)
* **Dépôt GitHub officiel :** [https://github.com/ademsouagui13-cyber/portfolio-web-client](https://github.com/ademsouagui13-cyber/portfolio-web-client)

---

## 🚀 Présentation & Philosophie du Portfolio

Ce site vitrine a été conçu pour refléter ma double compétence unique :
1. **Développeur Logiciel & Web Client :** Maîtrise des standards du web sans framework externe (Vanilla HTML5 / CSS3 / ES6+ JavaScript), programmation de jeux sous Unreal Engine 5 en C++, algorithmique en Python et POO en Java.
2. **Technicien Geek Squad (Best Buy) :** Diagnostic matériel et logiciel en conditions réelles, assistance client, réinstallation d'OS et optimisation système.

Le tout est propulsé par une direction artistique percutante : **Noir Obsidienne & Vert Émeraude / Mint Néon**, avec effets Glassmorphism, commutateur bilingue **FR / EN** instantané, et un **HUD de diagnostic matériel** novateur.

---

## 📂 Structure du Projet

```text
portfolio/
├── index.html              # Page unique avec les 7 sections sémantiques et le HUD
├── css/
│   └── styles.css          # Feuille de styles externe (Noir & Vert Émeraude, HUD, responsive)
├── js/
│   ├── projets-data.js     # Données structurées des projets bilingues (FR / EN)
│   ├── i18n.js             # Dictionnaire d'internationalisation bilingue (FR / EN)
│   └── main.js             # Logique applicative : rendu DOM, HUD live, filtres, formulaire
├── assets/
│   ├── images/             # Médias et captures
│   └── icons/              # Icônes vectorielles
├── JOURNAL-IA.md           # Journal sincère et documenté d'utilisation de l'IA (obligatoire)
└── README.md               # Documentation officielle du projet
```

---

## 📑 Les 7 Parties Obligatoires (Grille d'Évaluation)

1. **En-tête & Navigation (`#header`) :**
   Logo `<Adem.dev />`, menu de navigation fluide par ancres, commutateur bilingue `[ FR / EN ]`, basculeur de thème sombre/clair et menu hamburger compact pour appareils mobiles.
2. **Accueil / Héros (`#accueil`) :**
   Badge de rôle Geek Squad & La Cité, phrase d'accroche authentique, appels à l'action vers Projets, CV et Contact, métriques clés (FPS, 100% Vanilla JS) et terminal héros interactif.
3. **À propos & CV Interactif (`#a-propos` & `#a-propos-cv`) :**
   Présentation de mon double profil (développeur + Geek Squad), fiche signalétique, et section CV complète découpée en 3 onglets interactifs :
   - *Expériences IT* (Agent Advisor Geek Squad Best Buy, Dépannage PC indépendant, Vente électronique).
   - *Formations Académiques* (Collège La Cité, Licence Science et Technologie, Baccalauréat Mathématiques).
   - *Langues* (Français, Anglais, Arabe, Kabyle) avec jauges de maîtrise stylisées.
4. **Compétences (`#competences`) :**
   8 cartes de savoir-faire techniques stylisées : HTML5 sémantique, CSS3 Glassmorphism, JavaScript ES6+, Diagnostic PC & Geek Squad, C++ / Unreal Engine 5, Python / IA, Java / POO, Git & GitHub Pages.
5. **Projets (`#projets`) :**
   Générés dynamiquement en JavaScript à partir de `projets-data.js`. Filtrage par onglets (*Tous*, *Web Client*, *Python & Java*, *Jeux Vidéo & C++*) et barre de recherche instantanée en temps réel (titres, descriptions et technologies).
6. **Contact (`#contact`) :**
   Courriel direct `ademsouagui13@gmail.com` avec bouton rapide de copie dans le presse-papier, numéro de téléphone direct, et formulaire accessible avec validation client en direct (`event.preventDefault()`, regex email, compteur de caractères et mémorisation du brouillon dans `localStorage`).
7. **Pied de page (`footer`) :**
   Année dynamique, crédits techniques et mentions de conformité W3C sans frameworks tiers.

---

## ⚡ Les Fonctionnalités "Du Jamais Vu" (Innovations Développeur)

* **Projet Phare Interactif — Geek Squad® Diagnostic & Certification Bench :**
  Directement accessible depuis la section **Projets** via le bouton *« ⚡ Tester la démo en direct »*, cette station automatisée conçue aux couleurs Geek Squad (Noir & Orange `#ff5500`) effectue un audit matériel et navigateur en direct :
  1. *GPU & WebGL* : Analyse de l'accélération graphique et résolution réelle.
  2. *CPU & Mémoire* : Audit des cœurs processeur et de la RAM.
  3. *DOM & Intégrité* : Contrôle du DOM (zéro fuite mémoire).
  4. *Jauge Tachymétrique & Certification* : Animation de la jauge SVG jusqu'à 99.8% avec certificat officiel signé par Adem Souagui.
* **Bilinguisme Instantané (FR / EN) :**
  Bascule immédiate de tous les textes, boutons, formulaires et projets du site sans aucun rechargement de page, avec persistance dans le `localStorage`.

---

## 💻 Comment Cloner et Tester en Local

```bash
# 1. Cloner le dépôt
git clone https://github.com/ademsouagui13-cyber/portfolio-web-client.git
cd portfolio-web-client

# 2. Ouvrir le site sous Windows
start index.html
```

---

## 🎤 Guide de Soutenance Orale (5 à 8 minutes)

1. **Parcours du site (1 min 30) :**
   - Ouvrir le site sur GitHub Pages.
   - Présenter la palette Noir & Vert Émeraude et le concept d'interface hybride Dev / Geek Squad.
   - Démontrer la réactivité sur mobile (menu hamburger) et cliquer sur `[ FR / EN ]` pour montrer le bilinguisme instantané.
2. **Démonstration Fonctionnelle (2 min 30) :**
   - **Section CV :** Montrer les onglets *Expériences*, *Formations* et *Langues* (mettre en valeur le rôle Geek Squad).
   - **Section Projets :** Filtrer par catégorie et taper un mot-clé dans la barre de recherche.
   - **Section Contact :** Démontrer la validation en direct sans rechargement (`event.preventDefault()`) et le bouton "Copier l'email".
   - **Le clou du spectacle (HUD) :** Appuyer sur la touche **T** pour ouvrir le HUD, montrer le calcul des FPS en temps réel et basculer l'accent de couleur en direct.
3. **Explication du Code (2 min) :**
   - `main.js` : pointer `initGeekSquadHud()` (lignes du `requestAnimationFrame`), `definirLangue()` et `initContactForm()`.
   - `styles.css` : pointer le bloc `:root` et les variables de couleur modulaires.
4. **Conclusion & IA (1 min) :**
   - Résumer `JOURNAL-IA.md` : expliquer comment l'outil a aidé à cadrer l'architecture et les regex, tandis que vous maîtrisez, expliquez et défendez chaque ligne du résultat final.
