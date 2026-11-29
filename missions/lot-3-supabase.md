# Mission — Lot 3 : comptes, back-end Supabase et vérification serveur

> 🔒 **Mission sensible : cochez « Jamais de relève ».** Elle touche à l'authentification et aux données.

## Prérequis faits par Dan avant de lancer
- Projet Supabase créé ; URL et clé publique `anon` écrites dans `src/config.js` (fichier public, pas de `.env`).
- Secret `shellrange_poivre` créé dans Supabase Vault (valeur aléatoire longue, connue de Dan seul).
- Confirmation d'e-mail activée dans les réglages d'authentification.

## Contexte
Projet ShellRange, lots 0 à 2 faits. Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §4 (accès visiteur), §9, §10 (en entier), §11, §14.

## Objectif
Brancher les vrais comptes, la progression et la vérification des réponses côté serveur.

## À faire
1. **Migrations SQL** `supabase/migrations/` (numérotées, rejouables sur une base vide) : tables de §10.2, **RLS sur toutes**, index utiles, contraintes (pseudo, longueur des notes), fonctions RPC de §10.3 en `SECURITY DEFINER` avec `SET search_path = public, pg_temp`, limitation à 10 tentatives/minute, calcul XP / rangs / série / badges de §9 **dans la base**.
2. **Seed** `supabase/seed/salles.sql` généré à partir des `room.json` (salles + questions, **sans réponses**) par `scripts/generer-seed.js`.
3. **Réponses** : `scripts/generer-reponses-sql.js` lit `prive/reponses.json` et écrit `prive/reponses.sql` (empreinte calculée en SQL avec le poivre du Vault). Écris dans `.equipe/rapport.md` la marche à suivre exacte pour Dan (dans quel ordre coller quels fichiers dans l'éditeur SQL).
4. **Front** :
   - `services/supabase.js` (client depuis `src/vendor/`, §5.2), `services/auth.js`, `services/progression.js`.
   - Pages `/inscription` et `/connexion` (carte centrée, objet 3D violet, messages d'erreur clairs en français, lien « mot de passe oublié »), page de confirmation d'e-mail, déconnexion dans l'en-tête.
   - `verification.js` utilise désormais la RPC (mode test local inchangé).
   - Progression, indices et notes enregistrés en base ; reprise d'une salle là où on s'était arrêté.
   - Visiteur : progression en `localStorage` sur les 2 salles gratuites de chaque camp, import proposé après l'inscription.
   - CSP de `_headers` complétée avec l'URL Supabase.
5. **Tests** :
   - `tests/sql/` : scénarios SQL commentés que Dan peut lancer dans l'éditeur pour vérifier la RLS (un utilisateur ne lit pas la progression d'un autre, personne ne lit `reponses`, écriture directe sur `progression` refusée, 11e tentative refusée).
   - Playwright (mode test) : inscription → formulaire validé côté client, messages d'erreur, import de la progression visiteur.
   - Test qui vérifie qu'aucun fichier suivi par git ne contient une réponse de `prive/reponses.json`.

## Critères d'acceptation
- Revue de sécurité complète (plugin security-guidance + contrôleur) sur les migrations et les services, consignée dans `.equipe/revues/`.
- Aucune table sans RLS ; aucune RPC sans `search_path` fixé.
- Rien côté client ne permet de lire ou de déduire une réponse.

## Ne fais pas
- Ne lis aucun `.env`, ne stocke aucun secret dans le dépôt, n'invente pas la valeur du poivre.
- Pas de connexion par réseau social ou par lien magique dans cette version.

## Fin de mission
`.equipe/rapport.md` à jour avec la **checklist de mise en place pour Dan**. Branche `clyde/lot-3-supabase`. Ne fusionne pas, ne pousse pas.
