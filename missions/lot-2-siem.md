# Mission — Lot 2 : moteur SIEM et salle défensive

## Contexte
Projet ShellRange. Lots 0 et 1 faits (le panneau de consignes et la vérification existent déjà : réutilise-les). Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §4.1, §5.4, §7, §8, §11, §14. Maquette : `maquettes/SalleDefense.dc.html` + captures.

## Objectif
Rendre jouable en local la première salle défensive : consignes à gauche, console SIEM à droite.

## À faire
1. **Moteur** `src/engines/siem/` en fonctions pures : analyse du langage de filtre (§7.2), filtrage, tri par heure, calcul des 4 tuiles de synthèse. Filtre invalide → message d'aide, jamais d'exception.
2. **Interface** : barre de filtre + compteur, tuiles, tableau des événements (en-tête collant, ligne sélectionnée, lignes critiques teintées), panneau de détail, boutons « Marquer comme preuve » (liste des preuves visible, gardée en local pour l'instant) et « Bloquer cette IP » (action simulée qui peut valider une tâche). Couleurs du **camp défensif (bleu)**, logo en violet. Fidèle à la maquette.
3. **Page de salle** : `src/pages/salle.js` choisit l'environnement selon `environnement.type` (`terminal` ou `siem`). Le panneau de consignes passe en bleu pour une salle défensive. Même structure que la salle offensive : barre globale de §4.1, puis barre de salle en dessous.
4. **Salle** `connexion-3h` (§13, n° 6) : environ 120 événements réalistes sur 24 h (sshd, CRON, nginx, sudo, useradd, postfix), dont la force brute de 3 h du matin. **IP de l'attaquant : une adresse de plage documentaire** (ex. `203.0.113.42`), pas l'IP de la maquette. 3 tâches : prendre en main la console, reconstituer l'attaque (IP, nombre d'échecs = 6, compte `backup`), contenir (bloquer l'IP + marquer comme preuve la connexion réussie et l'ajout de compte UID 0).
5. **Tests** :
   - `node --test` : au moins 25 cas sur le filtre (texte libre, `champ:valeur`, ET, exclusion, casse, filtre invalide) et sur les tuiles.
   - Playwright : jouer la salle de bout en bout en mode test.

## Critères d'acceptation
- La salle se termine de bout en bout.
- Filtrer 300 événements reste instantané (< 50 ms mesuré dans un test).
- Capture comparée à la maquette par le contrôleur.

## Ne fais pas
- Pas de Supabase (lot 3). Ne touche pas au moteur de terminal, sauf pour factoriser ce qui est commun aux deux salles.

## Fin de mission
`.equipe/rapport.md` à jour. Branche `clyde/lot-2-siem`. Ne fusionne pas, ne pousse pas.
