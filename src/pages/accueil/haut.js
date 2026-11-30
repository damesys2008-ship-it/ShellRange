// Haut de la page d'accueil : le héros (titre, boutons, scène 3D, aperçu d'une salle)
// et le bandeau d'atouts. Les textes viennent de maquettes/Main.dc.html.
import { creer } from '../../components/dom.js';
import { creerSceneHeros } from './scene.js';

const ATOUTS = [
  { numero: '[01]', titre: 'Machine dans le navigateur', texte: 'Terminal et bureau d’attaque prêts, rien à installer.' },
  { numero: '[02]', titre: 'Consignes à côté', texte: 'Le cours et la pratique sur le même écran.' },
  { numero: '[03]', titre: 'Flags à valider', texte: 'Chaque réponse vérifiée, chaque salle notée.' },
  { numero: '[04]', titre: 'Indices progressifs', texte: 'Un coup de pouce, jamais la solution d’office.' },
];

// Chaque ligne du terminal est une liste de morceaux ; `classe` colore un morceau.
const LIGNES_TERMINAL = [
  [
    { texte: 'dan@shellrange', classe: 'apercu__rouge' },
    { texte: ':' },
    { texte: '~', classe: 'apercu__pale' },
    { texte: '$ nmap -sV 10.10.42.7' },
  ],
  [{ texte: 'Starting Nmap scan…' }],
  [{ texte: 'PORT     STATE SERVICE    VERSION' }],
  [{ texte: '22/tcp   open  ssh        OpenSSH 9.2' }],
  [{ texte: '80/tcp   open  http       Apache 2.4.57' }],
  [{ texte: '8080/tcp open  http-proxy' }],
  [{ texte: 'Nmap done: 1 IP address (1 host up)', classe: 'apercu__pale' }],
  [
    { texte: 'dan@shellrange', classe: 'apercu__rouge' },
    { texte: ':' },
    { texte: '~', classe: 'apercu__pale' },
    { texte: '$ ' },
    { texte: ' ', classe: 'apercu__curseur' },
  ],
];

// ---------- Aperçu d'une salle (texte statique) ----------

function creerBarreDuTitre() {
  const pastilleGrise = () => creer('span', { classe: 'apercu__bouton-fenetre' });
  return creer(
    'div',
    { classe: 'apercu__barre' },
    pastilleGrise(),
    pastilleGrise(),
    pastilleGrise(),
    creer('span', { classe: 'apercu__nom-salle', texte: 'salle/nmap-01' }),
    creer('span', { classe: 'apercu__etat', texte: '● machine active · 58:12' }),
  );
}

function creerColonneDesConsignes() {
  return creer(
    'div',
    { classe: 'apercu__consignes' },
    creer('div', { classe: 'apercu__tache', texte: 'TÂCHE 2 / 5' }),
    creer('div', { classe: 'apercu__titre', texte: 'Scanner les ports' }),
    creer('p', { classe: 'apercu__texte', texte: 'Lance un scan sur la cible pour découvrir les services exposés.' }),
    creer('div', { classe: 'apercu__commande', texte: 'nmap -sV 10.10.42.7' }),
    creer('div', { classe: 'apercu__question', texte: 'Combien de ports sont ouverts ?' }),
    creer(
      'div',
      { classe: 'apercu__reponse' },
      creer('div', { classe: 'apercu__champ', texte: '3' }),
      creer('div', { classe: 'apercu__juste', texte: '✓ Juste' }),
    ),
  );
}

function creerLigneDuTerminal(morceaux) {
  const elements = morceaux.map(({ texte, classe }) => creer('span', { classe, texte }));
  return creer('div', { classe: 'apercu__ligne' }, ...elements);
}

function creerColonneDuTerminal() {
  return creer('div', { classe: 'apercu__terminal' }, ...LIGNES_TERMINAL.map(creerLigneDuTerminal));
}

function creerApercuDeSalle() {
  return creer(
    'div',
    { classe: 'apercu', attributs: { 'aria-hidden': 'true' } },
    creerBarreDuTitre(),
    creer('div', { classe: 'apercu__corps' }, creerColonneDesConsignes(), creerColonneDuTerminal()),
  );
}

// ---------- Héros ----------

function creerTitreDuHeros() {
  const mot = (texte, classe) =>
    creer('span', { classe: `heros__mot ${classe}`.trim(), texte, attributs: { 'data-testid': 'mot-heros' } });
  return creer(
    'h1',
    { classe: 'heros__titre', attributs: { id: 'titre-heros', 'data-testid': 'titre-heros' } },
    mot('Entre.', ''),
    mot('Casse.', 'heros__mot--rouge'),
    mot('Comprends.', ''),
  );
}

function creerPastilleDuHeros() {
  return creer(
    'div',
    { classe: 'pastille pastille--violet' },
    creer('span', { classe: 'heros__point' }),
    "terrain d'entraînement au pentest · gratuit",
  );
}

function creerSousTitreDuHeros() {
  return creer('p', {
    classe: 'heros__sous-titre',
    texte:
      'Attaque ou défense, à toi de choisir ton camp. Une vraie machine dans ton navigateur à droite, les consignes pas à pas à gauche. Tu trouves les flags, tu valides, tu montes en niveau.',
  });
}

function creerBoutonsDuHeros() {
  return creer(
    'div',
    { classe: 'heros__boutons' },
    creer('a', {
      classe: 'bouton bouton--violet bouton--grand',
      texte: 'Lancer ma première salle →',
      attributs: { href: '/salles' },
    }),
    creer('a', {
      classe: 'bouton bouton--contour bouton--grand',
      texte: 'Voir les parcours',
      attributs: { href: '/parcours' },
    }),
  );
}

function creerColonneDuTexte() {
  return creer(
    'div',
    { classe: 'heros__texte' },
    creerPastilleDuHeros(),
    creerTitreDuHeros(),
    creerSousTitreDuHeros(),
    creerBoutonsDuHeros(),
  );
}

function creerScene() {
  return creer(
    'div',
    { classe: 'scene', attributs: { 'data-testid': 'scene-heros' } },
    creer('div', { classe: 'scene__contenu' }, creerSceneHeros(), creerApercuDeSalle()),
  );
}

function creerHeros() {
  return creer(
    'section',
    { classe: 'conteneur heros', attributs: { 'aria-labelledby': 'titre-heros' } },
    creerColonneDuTexte(),
    creerScene(),
  );
}

// ---------- Bandeau d'atouts ----------

function creerAtout({ numero, titre, texte }) {
  return creer(
    'li',
    { classe: 'atout' },
    creer('span', { classe: 'atout__numero', texte: numero, attributs: { 'aria-hidden': 'true' } }),
    creer(
      'div',
      {},
      creer('p', { classe: 'atout__titre', texte: titre }),
      creer('p', { classe: 'atout__texte', texte }),
    ),
  );
}

function creerBandeauDAtouts() {
  return creer(
    'section',
    { classe: 'atouts', attributs: { 'aria-label': 'Les atouts de ShellRange' } },
    creer('ul', { classe: 'conteneur atouts__liste' }, ...ATOUTS.map(creerAtout)),
  );
}

/** @returns {DocumentFragment} Le héros puis le bandeau d'atouts. */
export function creerHautAccueil() {
  const fragment = document.createDocumentFragment();
  fragment.append(creerHeros(), creerBandeauDAtouts());
  return fragment;
}
