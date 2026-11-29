# ShellRange — mode d'emploi du kit Clyde

## Ce que contient le kit
| Élément | Rôle |
|---|---|
| `CAHIER_DES_CHARGES.md` | La référence complète. Clyde ne lit que les sections citées par chaque mission. |
| `missions/` | Une mission par lot, à donner à Clyde dans l'ordre. |
| `maquettes/` | Les sources des 5 maquettes validées (référence visuelle). |
| `LISEZ-MOI-DAN.md` | Ce fichier (pour toi, Clyde n'en a pas besoin). |

## Mise en place (une seule fois)
1. Crée le dossier `%USERPROFILE%\Applis\ShellRange` et dézippe le kit **dedans** : `CAHIER_DES_CHARGES.md`, `missions\` et `maquettes\` doivent être à la racine du dossier.
2. Ouvre la toile des maquettes ShellRange et **exporte chaque écran en image PNG** (Accueil, Catalogue, Salle offensive, Salle défensive, Profil et la planche des logos). Garde-les dans un dossier à part, tu les donneras à Clyde à l'étape 4.
3. Vérifie que Node.js est installé (`node -v` dans PowerShell, version 20 ou plus) : il faut Node pour le serveur de dev et Playwright.
4. Lance Clyde sur ce dossier (appli **Clyde.exe** → choisis le dossier → **Mode journée**, ou `clyde` dans PowerShell depuis le dossier). Accepte le `git init` proposé. Ajoute les 6 images avec `/images` dès le début de la session : elles iront dans `.equipe/references/`.

## Lancer un lot
Dans le champ « objectif » de l'appli (ou après `clyde` dans PowerShell), colle **exactement** :

| Lot | Objectif à donner à Clyde | Mode | Relève |
|---|---|---|---|
| 0 | `Lis missions/lot-0-socle.md et réalise la mission décrite.` | Journée | OK |
| 1 | `Lis missions/lot-1-terminal.md et réalise la mission décrite.` | Journée | OK |
| 2 | `Lis missions/lot-2-siem.md et réalise la mission décrite.` | Journée | OK |
| 3 | `Lis missions/lot-3-supabase.md et réalise la mission décrite.` | Journée | **Jamais de relève** |
| 4 | `Lis missions/lot-4-catalogue-profil.md et réalise la mission décrite.` | Journée | OK |
| 5a | `Lis missions/lot-5a-salles-offensives.md et réalise la mission décrite.` | **Nuit** | OK |
| 5b | `Lis missions/lot-5b-salles-defensives.md et réalise la mission décrite.` | **Nuit** | OK |
| 6 | `Lis missions/lot-6-securite-mise-en-ligne.md et réalise la mission décrite.` | Journée | **Jamais de relève** |

Pour la nuit : `nuit -Ajouter "Lis missions/lot-5a-salles-offensives.md et réalise la mission décrite."` (ou l'écran **File de nuit** de l'appli), puis `nuit`. Laisse le PC **branché**.

## Entre deux lots (ne saute pas cette étape)
1. **Relis la branche** dans l'écran **Relecture** de l'appli (pas la suggestion grisée « fusionne… » dans le terminal).
2. **Teste toi-même** : `npm run dev`, puis ouvre l'adresse affichée dans ton navigateur et joue avec ce qui vient d'être fait.
3. Lis `.equipe/rapport.md` : Clyde y note ce qui reste et les écarts.
4. Fusionne la branche dans `main` **toi-même** quand tu es satisfait, puis lance le lot suivant.

## Avant le lot 3 (Supabase)
- Crée un projet sur supabase.com (comme pour Lexia).
- Mets l'URL du projet et la clé publique `anon` dans `src/config.js`.
- Dans **Vault**, crée le secret `shellrange_poivre` avec une longue valeur aléatoire. Ne la donne à personne, pas même à Clyde.
- Active la confirmation d'e-mail dans les réglages d'authentification.
- À la fin du lot, suis la checklist que Clyde aura écrite dans `.equipe/rapport.md` pour coller les fichiers SQL dans l'éditeur SQL de Supabase, dans l'ordre.

## À faire toi-même (Clyde ne peut pas)
- **Relire chaque salle** : l'exactitude technique, c'est ton terrain de jeu de futur pentester. Joue chaque salle en entier avant de la publier.
- Garder `prive\reponses.json` hors de GitHub (il est dans `.gitignore`, ne le force jamais).
- Acheter le domaine `shellrange.com` et faire le déploiement en suivant `docs/DEPLOIEMENT.md` (lot 6).
- Remplir les `[À COMPLÉTER]` des mentions légales.

## Si le quota tombe en plein lot
Le lot 1 est le plus gros. S'il ne passe pas en une session, relance avec :
`Reprends la mission missions/lot-1-terminal.md là où elle s'est arrêtée : lis .equipe/rapport.md et .equipe/plan.md d'abord.`
