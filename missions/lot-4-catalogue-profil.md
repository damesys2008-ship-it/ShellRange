# Mission — Lot 4 : catalogue, parcours, profil, classement, badges

## Contexte
Projet ShellRange, lots 0 à 3 faits (comptes et progression en base). Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §4 (dont §4.1), §9, §10.3, §12, §14. Maquettes : `maquettes/Catalogue.dc.html` et `maquettes/Profil.dc.html` + captures.

## Objectif
Toutes les pages de navigation et de progression.

## À faire
1. **Catalogue** `/salles` (fidèle à la maquette) : carte « Reprendre » (dernière salle commencée), sélecteur de camp **Les deux / Offensif / Défensif** (violet / rouge / bleu), filtres de niveau, puces de thèmes, recherche texte, grille de cartes avec objet 3D aux couleurs du camp, étiquette OFF/DEF, durée, statut (nouvelle, en cours avec %, terminée, verrouillée). Filtres reflétés dans l'URL (`?camp=def&niveau=debutant`).
2. **Parcours** `/parcours/:slug` : titre, camp, description, liste ordonnée des salles avec progression, barre de progression du parcours.
3. **Profil** `/profil` (fidèle à la maquette) : en-tête avec avatar 3D, rang, niveau et barre d'XP, XP offensif (rouge) / défensif (bleu), progression vers le rang Purple, 4 statistiques, carte d'activité sur 26 semaines (données réelles), compétences par thème, badges cliquables avec description, dernières salles.
4. **Profil public** `/u/:pseudo` : même page en lecture seule, sans notes ni informations privées.
5. **Classement** `/classement` : tableau paginé (rang, pseudo, XP offensif, XP défensif, total), ligne de l'utilisateur mise en valeur, filtre par camp.
6. **Barre de navigation** (§4.1) : brancher les vraies valeurs (série, XP, pseudo) et le menu du profil. **Pas de barre latérale.**
7. **Tests** : Playwright sur chaque page (mode test), filtres du catalogue, pagination du classement, accès refusé au profil privé d'un autre.

## Critères d'acceptation
- Captures des pages comparées aux maquettes par le contrôleur.
- Les couleurs de camp sont respectées partout (rouge = offensif, bleu = défensif, violet = commun).
- Aucune donnée privée visible sur un profil public.

## Ne fais pas
- Ne modifie pas les règles de calcul d'XP en base (lot 3) sans le signaler.

## Fin de mission
`.equipe/rapport.md` à jour. Branche `clyde/lot-4-catalogue-profil`. Ne fusionne pas, ne pousse pas.
