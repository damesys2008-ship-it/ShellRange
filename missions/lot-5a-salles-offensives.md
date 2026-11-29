# Mission — Lot 5a : contenu des salles offensives

> 🌙 Bonne mission pour la **nuit** : peu de code, beaucoup de contenu.

## Contexte
Projet ShellRange, moteurs et pages terminés. Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §6.4 à §6.6, §8, §13. Inspire-toi de `src/content/rooms/nmap-cartographier/room.json` (salle de référence).

## Objectif
Écrire les 4 autres salles offensives de §13 : `terminal-sans-peur`, `droits-permissions`, `injection-sql`, `devenir-root`.

## Exigences de contenu
- **Exactitude technique** : commandes, options, sorties et messages d'erreur identiques à ceux d'un vrai Linux (Debian) et des vrais outils. En cas de doute, l'intendant vérifie dans la documentation officielle (pages `man`, documentation de l'outil).
- Pédagogie : chaque tâche explique **pourquoi** avant **comment**, en français simple, tutoiement, 3 à 6 tâches par salle, 2 à 4 questions par tâche, un indice par question.
- Chaque salle se termine par un encadré « Pour se défendre » (comment on corrige la faille), qui fait le lien avec le camp défensif.
- `injection-sql` utilise le **navigateur simulé** (§6.6) : page de connexion fictive d'une boutique inventée, contournement par `' OR 1=1 --`, puis une tâche sur les requêtes préparées comme correctif.
- `devenir-root` : utilisateur avec `sudo -l` qui autorise un binaire exploitable (ex. `find` ou `vim`), escalade, lecture de `/root/flag.txt`.
- Si le moteur ne sait pas faire quelque chose dont une salle a besoin, **ajoute la fonctionnalité au moteur avec ses tests** plutôt que de tricher dans le contenu.
- Réponses dans `prive/reponses.json`, mise à jour de `prive/reponses.sql` et du seed.

## Tests
- `tests/unit/rooms.test.js` passe pour toutes les salles.
- Un test Playwright par salle : la jouer de bout en bout en mode test.

## Fin de mission
`.equipe/rapport.md` : liste des salles, points techniques à faire relire par Dan en priorité. Branche `clyde/lot-5a-salles-offensives`. Ne fusionne pas, ne pousse pas.
