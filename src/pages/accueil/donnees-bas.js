// Textes, liens et noms de l'accueil (bas de page). Aucune logique : le rendu est dans bas.js.
// `objet` nomme l'objet 3D de la carte ; bas.js choisit comment le dessiner.
// Les textes viennent de maquettes/Main.dc.html.

export const CAMPS = [
  {
    couleur: 'rouge',
    etiquette: 'OFFENSIF · RED TEAM',
    titre: ['Pense comme', 'un attaquant.'],
    texte: "Reconnaissance, exploitation, escalade de privilèges : trouve la faille avant les vrais pirates, jusqu'au flag root.",
    mots: ['pentest web', 'réseau', 'privesc', 'machines'],
    bouton: 'Entrer côté attaque →',
    lien: '/salles?camp=offensif',
    objet: 'serveur-fissure',
  },
  {
    couleur: 'bleu',
    etiquette: 'DÉFENSIF · BLUE TEAM',
    titre: ['Pense comme', 'un analyste.'],
    texte: "Lire les journaux, repérer l'intrus, enquêter et durcir les systèmes : arrête l'attaque et explique comment elle est arrivée.",
    mots: ['analyse de logs', 'SOC & SIEM', 'forensic', 'durcissement'],
    bouton: 'Entrer côté défense →',
    lien: '/salles?camp=defensif',
    objet: 'bouclier',
  },
];

export const ETAPES = [
  {
    titre: 'Choisis une salle',
    texte: 'Linux, réseau, web, crypto… chaque salle est un mini-scénario avec un objectif clair et un niveau affiché.',
  },
  {
    titre: 'Démarre la machine',
    texte: "Un clic, et ta machine d'attaque s'ouvre à droite avec un terminal, un bureau et une cible isolée rien que pour toi.",
  },
  {
    titre: 'Trouve les flags',
    texte: 'Suis les consignes à gauche, réponds aux questions, valide les flags. Bloqué ? Un indice se débloque, puis la solution.',
  },
];

export const PARCOURS = [
  {
    slug: 'premiers-pas-sous-linux',
    camp: 'violet',
    niveau: 'DÉBUTANT · LES DEUX',
    nom: 'Premiers pas sous Linux',
    description: 'Le terminal, les fichiers, les droits.',
    duree: '8 salles · ~6 h',
  },
  {
    slug: 'reseau-et-nmap',
    camp: 'rouge',
    niveau: 'OFFENSIF · DÉBUTANT',
    nom: 'Réseau & Nmap',
    description: 'Cartographier, scanner, comprendre.',
    duree: '6 salles · ~5 h',
  },
  {
    slug: 'web-les-grandes-failles',
    camp: 'rouge',
    niveau: 'OFFENSIF · INTERMÉDIAIRE',
    nom: 'Web : les grandes failles',
    description: 'Injections, XSS, contrôle d’accès.',
    duree: '10 salles · ~9 h',
  },
  {
    slug: 'soc-et-siem',
    camp: 'bleu',
    niveau: 'DÉFENSIF · DÉBUTANT',
    nom: 'SOC & SIEM',
    description: 'Surveiller, trier les alertes, enquêter.',
    duree: '7 salles · ~6 h',
  },
  {
    slug: 'forensic-et-reponse-a-incident',
    camp: 'bleu',
    niveau: 'DÉFENSIF · INTERMÉDIAIRE',
    nom: 'Forensic & réponse à incident',
    description: 'Reconstituer une attaque, contenir les dégâts.',
    duree: '6 salles · ~8 h',
  },
];

export const BANDEAU_LEGAL = {
  titre: 'Un terrain de jeu 100 % légal',
  description:
    "Toutes les cibles sont des machines isolées créées pour l'exercice. La règle d'or de ShellRange : on n'attaque jamais un système sans autorisation écrite.",
};

export const APPEL_A_ACTION = {
  titre: "Ta première faille t'attend dans 30 secondes.",
  bouton: 'Créer mon compte',
  lien: '/inscription',
};
