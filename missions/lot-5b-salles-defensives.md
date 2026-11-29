# Mission — Lot 5b : contenu des salles défensives

> 🌙 Bonne mission pour la **nuit**.

## Contexte
Projet ShellRange. Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §6.3 à §6.4, §7, §8, §13. Salle de référence : `src/content/rooms/connexion-3h/room.json`.

## Objectif
Écrire les 4 autres salles défensives de §13 : `verrouiller-ssh`, `demasquer-phishing`, `traces-du-pirate`, `reponse-incident`.

## Exigences de contenu
- Mêmes exigences d'exactitude et de pédagogie que les salles offensives (3 à 6 tâches, 2 à 4 questions, un indice par question, tutoiement).
- Chaque salle se termine par un encadré « Ce que l'attaquant a fait » qui renvoie vers la salle offensive correspondante.
- `verrouiller-ssh` : environnement **terminal** (camp défensif, couleurs bleues) avec un `sshd_config` mal réglé (`PermitRootLogin yes`, `PasswordAuthentication yes`…) ; questions sur les lignes à corriger et pourquoi.
- `demasquer-phishing` : afficher un e-mail fictif complet (en-têtes bruts dans un onglet, rendu dans l'autre, **via le mini-format déclaratif, jamais du HTML brut**) ; indices : domaine sosie, `Reply-To` différent, échec SPF/DKIM, lien dont le texte et la cible diffèrent. Marques et sociétés **inventées** uniquement.
- `traces-du-pirate` et `reponse-incident` : environnement **SIEM**, 150 à 300 événements, chronologie d'attaque complète (reconnaissance → accès → escalade → persistance), IP de plages documentaires.
- `reponse-incident` se termine par un mini-rapport guidé (champs à remplir : chronologie, impact, mesures de confinement), comparé à des mots-clés attendus côté serveur.
- Si le moteur doit évoluer (ex. onglet e-mail), ajoute la fonctionnalité **avec ses tests**.
- Réponses dans `prive/reponses.json`, mise à jour de `prive/reponses.sql` et du seed.

## Tests
- `tests/unit/rooms.test.js` passe pour toutes les salles.
- Un test Playwright par salle.

## Fin de mission
`.equipe/rapport.md` : liste des salles et points à faire relire. Branche `clyde/lot-5b-salles-defensives`. Ne fusionne pas, ne pousse pas.
