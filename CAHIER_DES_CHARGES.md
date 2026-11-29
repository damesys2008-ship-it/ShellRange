# ShellRange — Cahier des charges (v1)

> Document de référence pour Clyde. Chaque lot de développement renvoie à des sections précises (§).
> **Lire seulement les sections citées dans la mission en cours** (économie de tokens).
> En cas de doute non couvert ici : choisir l'option la plus simple et la plus sûre, et la signaler dans `.equipe/rapport.md`.

---

## §1. Vision

ShellRange est une plateforme web d'entraînement à la cybersécurité, gratuite, inspirée du principe des « salles » : **les consignes à gauche, l'environnement de travail à droite**.

Deux camps :

| Camp | Couleur | Environnement de droite | Exemples |
|---|---|---|---|
| **Offensif** (red team) | rouge | terminal d'attaque simulé (+ navigateur simulé pour le web) | Nmap, injection SQL, escalade de privilèges |
| **Défensif** (blue team) | bleu | console SIEM simulée (journaux à filtrer) | analyse de logs, phishing, réponse à incident |
| **Les deux** | violet | — | rang « Purple », marque ShellRange |

Public : étudiants et débutants francophones. **Interface en français**, nom de marque en anglais.

**Règle d'or affichée partout : on n'attaque jamais un système sans autorisation écrite.** Toutes les cibles sont fictives et simulées dans le navigateur.

---

## §2. Périmètre

### Dans la v1
- Pages : accueil, inscription / connexion, catalogue des salles, page d'un parcours, salle offensive, salle défensive, profil, classement, charte éthique, mentions légales, 404.
- Moteur de **terminal simulé** (§6) et moteur de **console SIEM simulée** (§7).
- **Navigateur simulé** minimal pour les salles web (§6.6).
- Comptes, progression, XP, rangs, badges, série de jours (§9, §10).
- Validation des réponses **côté serveur uniquement** (§10.4).
- 10 salles de départ (§13).

### Hors périmètre v1 (ne pas coder)
- Vraies machines virtuelles ou conteneurs par élève.
- Paiement, abonnement, publicité, outils d'analyse d'audience.
- Version mobile ou tablette : **le site est uniquement PC** (§3.5).
- Éditeur de salles en ligne (les salles sont des fichiers dans le dépôt, §8).
- Chat, forum, commentaires.

---

## §3. Charte graphique

Les maquettes validées sont dans `maquettes/` (voir `maquettes/LISEZMOI.md`). **Elles font foi** pour la mise en page, les textes et les styles. Les captures PNG des maquettes sont aussi fournies via `/images`.

### §3.1 Couleurs (variables CSS à créer dans `src/styles/tokens.css`)

```css
:root {
  /* Fond et surfaces */
  --fond: #0E0F12;
  --fond-2: #111215;      /* barres latérales, en-têtes */
  --surface: #16181D;     /* cartes */
  --surface-active: #1D1F25;
  --terminal: #0A0B0D;
  --ligne: #262932;
  --ligne-forte: #33363F;

  /* Texte */
  --texte: #ECEAE3;
  --texte-2: #C9C7C0;
  --texte-doux: #9A9DA6;
  --texte-faible: #8E919A;

  /* Violet : marque + "les deux camps" */
  --violet: #9B6BFF;
  --violet-clair: #B794FF;
  --violet-pale: #C4A8FF;
  --violet-fonce: #5A32B8;
  --violet-fond: #17132A;
  --violet-bord: #3B2A5C;

  /* Rouge : offensif */
  --rouge: #FF3D5A;
  --rouge-clair: #FF7088;
  --rouge-doux: #FF5C77;
  --rouge-fonce: #C42642;
  --rouge-fond: #1A0F14;
  --rouge-bord: #5C2533;

  /* Bleu : défensif */
  --bleu: #4D8DFF;
  --bleu-clair: #8AB6FF;
  --bleu-pale: #A9C8FF;
  --bleu-fonce: #2F5FC4;
  --bleu-fond: #0F1626;
  --bleu-bord: #24395C;
}
```

Règles :
- **Jamais d'orange.**
- Bouton principal : fond coloré + texte `--fond` (contraste ≥ 4.5:1 vérifié).
- Rouge = tout ce qui est offensif, bleu = tout ce qui est défensif, violet = marque, éléments communs, rang Purple.
- Les niveaux (Débutant / Intermédiaire / Avancé) utilisent des teintes neutres et ne doivent pas être confondus avec les couleurs de camp.

### §3.2 Typographie
- Titres : **Syne** 700/800, interlettrage négatif (-0.02em à -0.04em).
- Texte : **Inter** 400/500/600.
- Code, terminal, étiquettes techniques : **JetBrains Mono** 400/600.
- Polices **auto-hébergées** dans `src/assets/fonts/` (woff2), pas d'appel à Google Fonts (vie privée + CSP).

### §3.3 Logo
**Le cube isométrique tricolore** (piste 02 de `maquettes/Logos.dc.html`, carte marquée « CHOISI ») :
- un cube vu en isométrie : **dessus violet clair `#B794FF`** (les deux camps), **face gauche rouge `#FF3D5A`** (offensif), **face droite bleue `#4D8DFF`** (défensif) ;
- gravé en blanc `#ECEAE3` : un chevron `>` sur la face rouge et un tiret bas `_` sur la face bleue (ensemble : l'invite `>_`) ;
- suivi du mot-symbole `shell` + `range` (« range » en violet `#9B6BFF`), en Syne 800, interlettrage -0.02em.

Coordonnées de référence (viewBox `0 0 120 120`) :
```svg
<polygon points="60,10 106,36 60,62 14,36" fill="#B794FF"/>
<polygon points="14,36 60,62 60,112 14,86" fill="#FF3D5A"/>
<polygon points="60,62 106,36 106,86 60,112" fill="#4D8DFF"/>
<path d="M10 14 l14 10 -14 10" transform="matrix(1,0.575,0,1,16,36)" fill="none" stroke="#ECEAE3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 36 h22" transform="matrix(1,-0.575,0,1,60,62)" stroke="#ECEAE3" stroke-width="8" stroke-linecap="round"/>
```
Déclinaisons à produire dans `src/components/logo.js` et `src/assets/` :
- **logo complet** (cube + mot-symbole) pour l'en-tête ;
- **symbole seul** pour la barre latérale et le profil ;
- **favicon** SVG + PNG 32 et 180 px : cube **sans gravures** (trois aplats), légèrement agrandi pour remplir le carré ;
- page de chargement : le cube en lévitation lente (mêmes règles que §3.4, coupé si `prefers-reduced-motion`).

Le logo est un objet 3D du site au même titre que les autres (§3.4) : mêmes angles, même rendu à aplats.

### §3.4 Objets 3D isométriques
Signature visuelle du site : petits objets 3D **en SVG isométrique** (angle 30°, trois faces : dessus clair, gauche moyenne, droite foncée), posés sur un socle sombre, avec une légère lévitation animée (`transform: translateY`, 4 à 6 s, `ease-in-out`).
- Types d'objets : **serveur** (fentes + LED), **cadenas**, **écran**, **bouclier** (défense), **serveur fissuré** (attaque), **cube** (badges).
- Couleurs : jeu rouge pour l'offensif, jeu bleu pour le défensif, jeu violet pour le commun.
- À factoriser dans `src/components/iso.js` : une fonction par objet qui reçoit une palette `{ dessus, gauche, droite }` et renvoie un élément SVG. Les coordonnées exactes sont dans les maquettes.
- Animation désactivée si `prefers-reduced-motion: reduce`.
- Tout SVG décoratif a `aria-hidden="true"`.

### §3.5 Format PC uniquement
- Largeur minimale de mise en page : **1280 px** (`min-width: 1280px` sur le conteneur racine).
- En dessous de 1024 px de large : afficher un écran plein « ShellRange se pratique sur ordinateur » avec le logo, à la place du contenu.
- Pas de menu burger, pas de mise en page mobile.

---

## §4. Pages et parcours

Correspondance avec les maquettes :

| Page | Route | Maquette |
|---|---|---|
| Accueil | `/` | `Main.dc.html` |
| Catalogue | `/salles` | `Catalogue.dc.html` |
| Parcours | `/parcours/:slug` | à dériver du catalogue (liste ordonnée de salles + progression) |
| Salle offensive | `/salle/:slug` (camp = off) | `Salle.dc.html` |
| Salle défensive | `/salle/:slug` (camp = def) | `SalleDefense.dc.html` |
| Profil | `/profil` et `/u/:pseudo` (public) | `Profil.dc.html` |
| Classement | `/classement` | à dériver du profil (tableau : rang, pseudo, XP off, XP def, total) |
| Connexion / inscription | `/connexion`, `/inscription` | à dériver (formulaire centré, carte `--surface`, objet 3D violet) |
| Charte éthique | `/charte` | texte simple |
| Mentions légales | `/mentions-legales` | texte simple, `[À COMPLÉTER]` pour les infos de l'éditeur |
| 404 | toute autre route | objet 3D + « Cette salle n'existe pas » |

### §4.1 Navigation (une seule barre, partout)
**Une seule barre de navigation horizontale en haut, identique sur toutes les pages** (composant `src/components/navbar.js`). **Aucune barre latérale.**
- Hauteur 64 px, fond `--fond`, bordure basse `--ligne`, collante en haut (`position: sticky`).
- À gauche : logo complet (cube + `shellrange`), lien vers `/`.
- Au centre-gauche : **Accueil**, **Salles**, **Parcours**, **Classement**. Lien actif : texte `--texte`, gras, soulignement violet de 2 px en bas, `aria-current="page"`.
- À droite, **visiteur** : « Se connecter » (lien) + « Commencer » (bouton violet).
- À droite, **connecté** : pastille de série (rouge, « ● série 7 j »), pastille d'XP totale (violet), bouton profil (mini cube + pseudo) menant à `/profil`, avec un menu : Mon profil, Mes notes, Se déconnecter.
- Largeur du contenu : 1320 px max centrés sur les pages classiques ; **pleine largeur** dans les salles.
- **Dans une salle** : la même barre globale, puis juste dessous la **barre de salle** (← Salles / titre / progression / état de la machine / boutons). La barre de salle ne contient pas de logo.

Routage : application monopage (SPA) avec routeur maison basé sur l'historique (`history.pushState`) et réécriture de toutes les routes vers `index.html` (fichier `_redirects` Cloudflare Pages).

Visiteur non connecté : accès à l'accueil, au catalogue, aux 2 premières salles de chaque camp (progression gardée dans `localStorage`, proposée à l'import à l'inscription). Le reste demande un compte.

---

## §5. Architecture technique

### §5.1 Choix
- **Front** : HTML + CSS + JavaScript **vanilla** en modules ES. **Aucun framework, aucune étape de build.**
- **Back** : **Supabase** (authentification, base PostgreSQL, fonctions RPC). Comme pour Lexia.
- **Hébergement** : **Cloudflare Pages** (site statique).
- **Tests** : `node --test` (intégré à Node, zéro dépendance) pour les moteurs ; **Playwright** pour les tests de bout en bout.

### §5.2 Politique de dépendances (stricte)
- Dépendance d'exécution autorisée : **`@supabase/supabase-js` uniquement**, version exacte épinglée, copiée dans `src/vendor/` (fichier ESM) avec son empreinte SHA-384 notée dans `src/vendor/VERSIONS.md`.
- Dépendance de développement autorisée : `@playwright/test`, version exacte.
- Toute installation : `npm install --ignore-scripts --save-exact`. Jamais de `npx -y`.
- L'intendant vérifie chaque paquet (éditeur, date, nombre de téléchargements, avis de sécurité) **avant** installation et le note dans `.equipe/rapport.md`.
- Toute autre dépendance : **interdite** sans accord écrit de Dan.

### §5.3 Arborescence
```
shellrange/
├── index.html
├── _headers                 # en-têtes de sécurité Cloudflare (§11)
├── _redirects               # /*  /index.html  200
├── src/
│   ├── app.js               # démarrage + routeur
│   ├── router.js
│   ├── styles/              # tokens.css, base.css, composants.css, pages/*.css
│   ├── assets/fonts/
│   ├── vendor/              # supabase-js épinglé + VERSIONS.md
│   ├── components/          # logo.js, iso.js, entete.js, carte-salle.js…
│   ├── pages/               # accueil.js, catalogue.js, salle.js, profil.js…
│   ├── engines/
│   │   ├── terminal/        # moteur §6 (fonctions pures, sans DOM)
│   │   ├── siem/            # moteur §7 (fonctions pures, sans DOM)
│   │   └── browser/         # navigateur simulé §6.6
│   ├── services/            # supabase.js, progression.js, auth.js
│   └── content/rooms/<slug>/room.json   # salles §8
├── supabase/
│   ├── migrations/          # SQL versionné (§10)
│   └── seed/                # salles et questions (SANS réponses)
├── prive/                   # IGNORÉ PAR GIT (.gitignore) — jamais publié
│   └── reponses.json        # réponses en clair, source unique (§10.4)
├── scripts/
│   └── generer-reponses-sql.js  # prive/reponses.json → prive/reponses.sql (à coller par Dan)
└── tests/
    ├── unit/                # node --test
    └── e2e/                 # Playwright
```

### §5.4 Règles de code
- Appliquer `.equipe/regles-clean-code.md`.
- Les moteurs (`engines/`) sont des **fonctions pures** : entrée → sortie, sans accès au DOM ni au réseau. C'est ce qui les rend testables.
- **Interdits** : `innerHTML` / `outerHTML` / `insertAdjacentHTML` avec des données (contenu de salle, saisie utilisateur, pseudo), `eval`, `new Function`, `document.write`. Construire le DOM avec `createElement` + `textContent`.
- Nommage en français pour le métier (salle, tache, question, camp…), anglais toléré pour le technique.

---

## §6. Moteur de terminal simulé (salles offensives)

### §6.1 Principe
Un **interpréteur de commandes simulé**, entièrement dans le navigateur. Il ne lance jamais de vrai programme. Il combine :
1. des **commandes génériques** (identiques partout) ;
2. des **commandes scénarisées** propres à chaque salle, décrites dans `room.json`.

### §6.2 Interface
- Invite : `utilisateur@hote:chemin$` (couleurs : utilisateur@hôte en rouge, chemin en bleu pâle). L'invite change quand le scénario change d'état (ex. après une connexion SSH : `backup@srv-web-01:~$`).
- Historique avec ↑/↓, autocomplétion avec Tab (commandes + chemins du système de fichiers virtuel).
- `Ctrl+L` efface l'écran, `Ctrl+C` annule la ligne en cours (affiche `^C`).
- Sortie limitée à 2 000 lignes (les plus anciennes disparaissent).
- Onglets **Terminal / Bureau / Notes** (voir maquette). Bureau = icônes qui ouvrent les outils de la salle. Notes = zone de texte sauvegardée par salle (§10).
- Barre du bas : IP de la cible, IP de la machine d'attaque, mention « réseau isolé · aucune sortie internet », bouton « Réinitialiser la cible » (remet l'état du scénario à zéro, garde les notes).

### §6.3 Système de fichiers virtuel
Arborescence décrite dans `room.json` (`fs`), avec propriétaire, droits (format `rwxr-xr-x`) et contenu texte. Les droits sont **respectés** (`cat` d'un fichier sans droit de lecture → `Permission denied`), ce qui permet les salles d'escalade de privilèges.

### §6.4 Commandes génériques
`help`, `clear`, `pwd`, `cd`, `ls` (avec `-l`, `-a`, `-la`), `cat`, `echo`, `whoami`, `id`, `hostname`, `history`, `grep` (sur fichier et via `|`), `head`, `tail`, `wc -l`, `find` (`-name`, `-perm`), `file`, `man <cmd>` (aide courte en français).
- Pipes `|` simples (un ou deux niveaux) et redirection `>` vers un fichier du FS virtuel.
- Commande inconnue : `bash: <cmd>: commande introuvable (tape help)`.
- Commande réseau vers une IP hors scénario : délai court puis « hôte injoignable (réseau isolé) ».

### §6.5 Commandes scénarisées
Dans `room.json`, chaque règle a :
- `motif` : expression régulière testée sur la ligne entière ;
- `etat` (optionnel) : n'est active que dans cet état du scénario ;
- `sortie` : texte affiché, pouvant contenir `{{ip_cible}}` ;
- `delai_ms` (optionnel, max 3 000) : simule la durée d'un scan ;
- `nouvel_etat` (optionnel) : change l'état (et donc l'invite, le FS courant, les règles actives).

Ordre : règles scénarisées d'abord, puis commandes génériques, puis « introuvable ».

Commandes à prévoir dans les salles de départ : `nmap` (avec `-sV`, `-O`, `-p`, `--script`), `ping`, `curl`, `ssh`, `sudo -l`, `sudo`, `john` / `hashcat` (simulés), `hash-identifier`, `gobuster` (simulé).

### §6.6 Navigateur simulé (salles web)
Onglet « Navigateur » dans la zone de droite : barre d'adresse (limitée aux URL de la cible définies dans la salle) et rendu de **pages fictives décrites dans `room.json`** (formulaire de connexion, page de recherche…).
- Les vulnérabilités sont **simulées par règles** : par exemple, si le champ « identifiant » correspond au motif `'\s*or\s*1\s*=\s*1` → afficher la page « Bienvenue admin ».
- Le rendu des pages fictives passe par un mini-format déclaratif (titres, paragraphes, champs, boutons, tableaux), **jamais par du HTML brut** (§5.4).
- Pour les salles XSS : afficher ce que le « navigateur de la victime » exécuterait sous forme de **simulation textuelle** (« Le script s'exécute : alert(document.cookie) »). Ne jamais exécuter réellement le code saisi.

---

## §7. Moteur de console SIEM simulée (salles défensives)

### §7.1 Interface (voir `SalleDefense.dc.html`)
- Barre de filtre + compteur `N / total événements`.
- 4 tuiles de synthèse (événements, alertes critiques, hôtes surveillés, pic d'activité) calculées à partir du jeu de données.
- Tableau des événements : heure, hôte, source, niveau (`info` gris, `warn` bleu pâle, `critique` rouge), message. Clic sur une ligne → panneau de détail à droite.
- Boutons « Marquer comme preuve » (la ligne rejoint la liste des preuves de la salle, sauvegardée) et « Bloquer cette IP » (action simulée, peut être demandée par une tâche).

### §7.2 Langage de filtre
- Texte libre : recherche insensible à la casse sur tous les champs.
- `champ:valeur` (`ip:`, `hote:`, `niveau:`, `user:`, `service:`).
- Plusieurs termes séparés par des espaces = ET logique ; `-terme` = exclusion.
- Filtre invalide : message d'aide sous la barre, jamais d'erreur bloquante.

### §7.3 Données
Jeu d'événements dans `room.json` (`journal`), entre 30 et 300 lignes par salle, **réalistes** (formats syslog / sshd / nginx / auth.log), avec du bruit normal autour de l'attaque. Les IP d'attaquants utilisent des plages documentaires ou fictives, jamais une vraie IP identifiable de particulier.

---

## §8. Format d'une salle (`src/content/rooms/<slug>/room.json`)

```json
{
  "slug": "nmap-cartographier",
  "titre": "Nmap : cartographier un réseau",
  "camp": "off",
  "niveau": "debutant",
  "parcours": "reseau-nmap",
  "ordre": 2,
  "duree_min": 60,
  "objet3d": "serveur",
  "theme": "#réseau",
  "intro": "Avant d'attaquer, on observe…",
  "environnement": {
    "type": "terminal",
    "ip_cible": "10.10.42.7",
    "ip_attaquant": "10.8.0.14",
    "invite": { "utilisateur": "dan", "hote": "shellrange" },
    "fs": { "/home/dan/notes.txt": { "proprio": "dan", "droits": "rw-r--r--", "contenu": "Cible : 10.10.42.7" } },
    "regles": [
      { "motif": "^nmap\\s+.*-sV.*10\\.10\\.42\\.7", "delai_ms": 1500, "sortie": "PORT     STATE SERVICE    VERSION\n22/tcp   open  ssh        OpenSSH 9.2p1\n…" }
    ]
  },
  "taches": [
    {
      "id": "t2",
      "titre": "Scanner les ports",
      "texte": "Un port ouvert, c'est une porte…",
      "code": "nmap -sV 10.10.42.7",
      "indice": "L'option -sV demande à nmap…",
      "questions": [
        { "id": "q1", "label": "Combien de ports TCP sont ouverts ?", "format": "un nombre", "xp": 20 }
      ]
    }
  ]
}
```

Règles :
- **Aucune réponse dans `room.json`.** Les réponses vivent uniquement dans `prive/reponses.json` (ignoré par git, §10.4).
- `environnement.type` : `terminal` (offensif, avec option `navigateur`) ou `siem` (défensif, avec `journal`).
- Un script `tests/unit/rooms.test.js` valide toutes les salles : champs obligatoires, ids uniques, au moins une question par tâche, chaque question a bien une réponse dans le seed, aucune chaîne qui ressemble à une réponse dans le JSON.
- Les tâches se débloquent dans l'ordre : la tâche N+1 s'ouvre quand toutes les questions de la tâche N sont validées.

---

## §9. Progression, XP, rangs, badges

### §9.1 XP
- Chaque question rapporte son `xp` (défaut 20), compté dans le camp de la salle.
- Indice débloqué : **-10 XP** sur la question concernée (jamais en dessous de 5).
- Salle terminée : bonus de 50 XP.
- Une question ne rapporte de l'XP qu'une fois.

### §9.2 Rangs (sur l'XP totale)
| XP totale | Rang |
|---|---|
| 0 | Script Kiddie |
| 300 | Packet Sniffer |
| 1 000 | Shell Walker |
| 2 500 | Root Seeker |
| 5 000 | Exploit Artisan |
| 10 000 | Zero Day |

**Rang Purple** : affiché en plus, en violet, dès qu'on a **1 000 XP dans chaque camp**.

Niveau = `floor(XP totale / 500) + 1`, barre de progression vers le niveau suivant.

### §9.3 Série
Une journée compte si au moins une question est validée (fuseau Europe/Paris). La série retombe à 0 après un jour sans activité.

### §9.4 Badges de départ
Premier flag · Série de 7 · Scanner né (parcours Réseau & Nmap fini) · Sans filet (salle intermédiaire sans indice) · Root (dernière salle offensive avancée) · Oiseau de nuit (flag validé entre 0 h et 5 h) · Gardien (première salle défensive finie) · Purple (rang Purple atteint). Les badges sont attribués **côté serveur** (§10).

---

## §10. Back-end Supabase

### §10.1 Authentification
- E-mail + mot de passe, confirmation par e-mail obligatoire (comme Lexia).
- Pseudo unique, 3 à 20 caractères, `^[a-zA-Z0-9_-]+$`, liste de mots interdits basique.
- Mot de passe : 10 caractères minimum.

### §10.2 Tables (migrations SQL dans `supabase/migrations/`)
- `profils` (id = auth.uid, pseudo, cree_le) — lecture publique du pseudo et des stats, écriture par le propriétaire seulement.
- `salles` (slug, camp, niveau, parcours, ordre) — lecture publique.
- `questions` (salle_slug, tache_id, question_id, xp) — lecture publique.
- `reponses` (salle_slug, question_id, empreinte) — **aucune politique de lecture** : invisible pour les clients.
- `progression` (user_id, salle_slug, question_id, valide_le, xp_gagne, indice_utilise) — lecture par le propriétaire ; **pas d'écriture directe**, uniquement via RPC.
- `tentatives` (user_id, salle_slug, question_id, tente_le) — pour la limitation de débit.
- `badges_obtenus` (user_id, badge, obtenu_le) — lecture publique, écriture via RPC.
- `notes` (user_id, salle_slug, contenu ≤ 10 000 caractères, preuves jsonb) — propriétaire seulement.

**RLS activée sur toutes les tables, sans exception.**

### §10.3 Fonctions RPC (`SECURITY DEFINER`, `search_path` fixé)
- `verifier_reponse(salle_slug, question_id, reponse)` → `{ juste, xp_gagne, badges_nouveaux }`.
- `utiliser_indice(salle_slug, question_id)`.
- `ma_progression(salle_slug)`, `mon_profil()`, `profil_public(pseudo)`, `classement(limite, decalage)`.

### §10.4 Vérification des réponses
- Normalisation identique côté seed et côté fonction : minuscules, espaces de début/fin retirés, espaces multiples réduits.
- Stockage : `empreinte = encode(digest(normalise(reponse) || poivre, 'sha256'), 'hex')`. Le **poivre** est un secret stocké dans Supabase Vault, jamais dans le dépôt.
- Une question peut avoir plusieurs réponses acceptées (ex. `-sV` et `-sv`).
- **Source des réponses** : `prive/reponses.json` (format `{ "<salle>": { "<question>": ["réponse 1", "réponse 2"] } }`), **ignoré par git**. Le script `scripts/generer-reponses-sql.js` produit `prive/reponses.sql` (insertions qui calculent l'empreinte côté base avec le poivre du Vault) ; **Dan** le colle dans l'éditeur SQL de Supabase. Le dépôt peut ainsi être public sans dévoiler une seule réponse.
- **Mode test local** : quand la page tourne sur `localhost` ET que Playwright a posé `window.__SR_TEST__ = true` (via `addInitScript`), `services/verification.js` utilise `services/verification-locale.js`, qui lit `prive/reponses.json` servi par le serveur de développement. Ce mode est impossible en production (vérification du nom d'hôte + fichier absent du déploiement).
- **Limite : 10 tentatives par minute** par utilisateur et par question, puis message « Doucement, réessaie dans une minute ».
- Visiteur non connecté : vérification via une fonction `verifier_reponse_anonyme` limitée aux salles gratuites, avec limitation par IP.

---

## §11. Sécurité (priorité maximale)

> Un site d'entraînement au hacking **sera** attaqué par ses propres utilisateurs. C'est un projet de vitrine pour un futur pentester : il doit être exemplaire.

- Aucune clé secrète côté front : seulement l'URL Supabase et la clé publique `anon`.
- RLS partout (§10.2), écritures sensibles uniquement via RPC.
- Rien qui permette de deviner les réponses côté client : ni réponse, ni empreinte, ni longueur.
- `prive/` est dans `.gitignore` dès le premier commit ; un test vérifie qu'aucun fichier suivi par git ne contient une réponse de `prive/reponses.json`.
- Les fichiers de configuration publics (URL Supabase + clé `anon`) sont dans `src/config.js`. **Aucun `.env`** n'est nécessaire au front (et Clyde n'a pas le droit de lire les `.env`).
- En-têtes `_headers` :
  - `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://<projet>.supabase.co; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
- Pas de style inline dans le HTML final (CSP), pas de script inline.
- Toute donnée affichée (pseudo, notes, contenu de salle) passe par `textContent`.
- Le moteur de terminal et le navigateur simulé n'exécutent **jamais** la saisie de l'utilisateur.
- Revue de sécurité (plugin security-guidance + agent contrôleur) obligatoire à chaque lot qui touche à l'authentification, aux RPC ou au rendu.

---

## §12. Qualité

- **Accessibilité** : vrais `<button>`, `<a href>`, `<label>` liés aux champs ; navigation complète au clavier (le terminal garde le focus mais `Échap` permet d'en sortir) ; contrastes ≥ 4.5:1 ; `aria-live="polite"` sur le résultat d'une réponse.
- **Performance** : page d'accueil < 300 Ko hors polices ; aucune image matricielle lourde (les objets 3D sont en SVG).
- **Tests** : chaque moteur couvert par `node --test` (commandes génériques, règles, droits du FS, langage de filtre SIEM) ; un test Playwright par parcours principal (inscription → salle → validation → profil).
- **Vérification visuelle** : capture Playwright de chaque page, comparée aux maquettes par le contrôleur.

---

## §13. Contenu de départ (10 salles)

Le contenu technique doit être **exact** : commandes, options et sorties réalistes. Dan relit chaque salle avant publication.

**Offensif**
1. `terminal-sans-peur` — Débutant — Le terminal sans peur (se déplacer, lire, chercher, `grep`, `find`).
2. `nmap-cartographier` — Débutant — Nmap : cartographier un réseau (`ping`, `nmap`, `-sV`, `-O`, scripts NSE). *Reprendre le scénario de la maquette.*
3. `droits-permissions` — Débutant — Droits et permissions (`ls -l`, `chmod`, SUID, `find -perm`).
4. `injection-sql` — Intermédiaire — Injection SQL : la porte dérobée (navigateur simulé, contournement de connexion).
5. `devenir-root` — Avancé — Devenir root (`sudo -l`, mauvaise configuration sudo, escalade).

**Défensif**
6. `connexion-3h` — Débutant — La connexion de 3 h du matin (force brute SSH dans le SIEM). *Reprendre le scénario de la maquette : IP 185.220.101.42 → remplacer par une IP fictive de plage documentaire, 6 échecs, compte `backup`.*
7. `verrouiller-ssh` — Débutant — Verrouiller un serveur SSH (lire `sshd_config` dans le terminal, repérer les mauvais réglages : connexion root, mot de passe, port).
8. `demasquer-phishing` — Débutant — Démasquer un phishing (en-têtes d'e-mail, liens trompeurs, SPF/DKIM).
9. `traces-du-pirate` — Intermédiaire — Les traces du pirate (reconstituer une chronologie d'attaque dans les journaux).
10. `reponse-incident` — Avancé — Réponse à incident (contenir, collecter les preuves, rédiger un mini-rapport guidé).

Parcours : *Premiers pas sous Linux* (1, 3), *Réseau & Nmap* (2), *Web : les grandes failles* (4), *Escalade de privilèges* (5), *SOC & SIEM* (6, 8), *Durcissement* (7), *Forensic & réponse à incident* (9, 10).

---

## §14. Définition de « terminé » (pour chaque lot)
- Les critères d'acceptation du lot sont tous vérifiés.
- Tests unitaires et e2e verts (`TEST_CMD`).
- Revue du contrôleur `VERDICT: VALIDE` sur chaque tâche [DEV].
- Captures Playwright des pages touchées dans `.equipe/captures/`.
- `.equipe/rapport.md` à jour : ce qui est fait, ce qui reste, les écarts avec ce cahier et pourquoi.
- Rien de poussé, rien de fusionné : Dan relit la branche dans l'écran Relecture.
