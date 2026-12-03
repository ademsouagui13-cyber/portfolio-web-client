/* ============================================================================
   CONTACT-CONFIG.JS — le seul fichier à toucher pour brancher le formulaire.

   Le site est statique (GitHub Pages) : il n'a pas de serveur, donc il ne peut
   pas envoyer de courriel tout seul. Le formulaire passe par Web3Forms, un
   service qui reçoit le POST et réexpédie le message à l'adresse ci-dessous.

   POUR ACTIVER (une fois, 30 secondes) :
     1. Aller sur https://web3forms.com
     2. Saisir ademsouagui13@gmail.com, valider
     3. Recopier la clé reçue par courriel dans `accessKey` ci-dessous

   Tant que la clé est vide, le formulaire n'envoie rien : il ouvre un courriel
   déjà rempli dans le logiciel de messagerie du visiteur. Le site ne casse
   jamais, mais l'envoi n'est pas automatique.
   ============================================================================ */

const CONTACT_CONFIG = {

  // Clé d'accès Web3Forms (un UUID). Vide = mode « courriel pré-rempli ».
  // Celle-ci est liée au domaine ademsouagui13-cyber.github.io.
  accessKey: '99bcafa6-24fa-40e0-b672-fd690e3f472b',

  endpoint: 'https://api.web3forms.com/submit',

  // Adresse qui reçoit les messages.
  destinataire: 'ademsouagui13@gmail.com',

  // Au-delà de ce délai, on considère que le réseau a lâché et on propose
  // le repli par courriel plutôt que de laisser le bouton tourner.
  delai: 18000,

  // Longueurs maximales, alignées sur les attributs maxlength du HTML.
  limites: { nom: 80, email: 120, sujet: 120, message: 2000 }
};
