# Mission — Lot 1 : moteur de terminal et salle offensive

## Contexte
Projet ShellRange. Le lot 0 (socle, charte, routeur) est fait. Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §5.4, §6 (en entier), §8, §10.4 (paragraphe « Mode test local » seulement), §11, §12, §14. Maquette : `maquettes/Salle.dc.html` + captures dans `.equipe/references/`.

## Objectif
Rendre **jouable en local** une vraie salle offensive : consignes à gauche, terminal simulé à droite, réponses vérifiées.

## À faire
1. **Moteur** `src/engines/terminal/` en **fonctions pures** (aucun accès au DOM) :
   - `systeme-fichiers.js` : FS virtuel (§6.3) avec droits respectés, `cd`, chemins relatifs/absolus, `~`, `..`.
   - `analyseur.js` : découpe d'une ligne (guillemets, pipes `|`, redirection `>`).
   - `commandes/` : un fichier par commande générique de §6.4.
   - `scenario.js` : règles de `room.json` (§6.5), états, invite qui change, `{{ip_cible}}`, `delai_ms` (le moteur renvoie le délai, c'est l'interface qui attend).
   - `terminal.js` : point d'entrée `executer(etat, ligne) → { etat, sortie, delaiMs, effacer }`.
2. **Interface** `src/pages/salle.js` + composants : panneau de consignes (tâches dépliables, verrouillage dans l'ordre, questions, indice, retour juste/faux avec `aria-live`), terminal (historique ↑/↓, Tab, `Ctrl+L`, `Ctrl+C`, `Échap` pour sortir du focus), onglets Terminal / Bureau / Notes, barre du bas, barre globale de §4.1 puis barre de salle en dessous, avec progression et minuteur de « machine active » (cosmétique, 60 min, bouton +1 h). Fidèle à la maquette.
3. **Vérification** : `src/services/verification.js` (interface) + `verification-locale.js` (mode test de §10.4). Pour ce lot, l'implémentation Supabase est un module qui renvoie « Connexion requise — bientôt disponible » (le lot 3 la branchera).
4. **Salle** `src/content/rooms/nmap-cartographier/room.json` : 5 tâches (préparer le terrain, scanner les ports, identifier le système avec `-O`, scripts NSE, flag final), en reprenant le scénario et les textes de la maquette. Sorties `nmap` réalistes (format exact de Nmap 7.9x). Réponses dans `prive/reponses.json`.
5. **Validateur de salles** `tests/unit/rooms.test.js` (§8).
6. **Tests** :
   - `node --test` : au moins 40 cas sur le moteur (FS et droits, chaque commande générique, pipes, redirection, règles et états, commande inconnue, IP hors scénario).
   - Playwright : jouer la salle Nmap de bout en bout en mode test (taper les commandes, répondre, voir la tâche suivante se débloquer, finir la salle).
   - Test de non-régression sécurité : taper `<img src=x onerror=alert(1)>` dans le terminal et dans une réponse → affiché comme texte, rien n'est exécuté.

## Critères d'acceptation
- La salle Nmap se termine de bout en bout au clavier seul.
- Aucun `innerHTML` avec des données dans `src/` (le contrôleur fait un `grep`).
- Capture de la salle comparée à la maquette par le contrôleur.
- `prive/` n'est pas suivi par git.

## Ne fais pas
- Pas de Supabase ni de comptes (lot 3). Pas de catalogue (lot 4). Pas de SIEM (lot 2).
- N'exécute jamais réellement la saisie de l'utilisateur.

## Fin de mission
`.equipe/rapport.md` à jour. Branche `clyde/lot-1-terminal`. Ne fusionne pas, ne pousse pas.
