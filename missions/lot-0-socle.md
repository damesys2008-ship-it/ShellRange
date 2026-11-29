# Mission — Lot 0 : socle, charte et pages simples

## Contexte
Tu construis **ShellRange**, une plateforme d'entraînement à la cybersécurité. Le cahier des charges est dans `CAHIER_DES_CHARGES.md`. Pour ce lot, lis **uniquement** : §1, §2, §3, §4 (dont §4.1 Navigation), §5, §11 (en-têtes et CSP), §12, §14. Les maquettes sont dans `maquettes/` (lis d'abord `maquettes/LISEZMOI.md`) et en images dans `.equipe/references/`.

## Objectif
Poser le socle du projet : arborescence, charte graphique, composants de base, routeur, et les pages qui n'ont pas besoin de moteur ni de back-end.

## À faire
1. **Arborescence** de §5.3 (dossiers vides acceptés avec un `.gitkeep`), `.gitignore` contenant au minimum `prive/`, `node_modules/`, `.equipe/`, `test-results/`, `playwright-report/`.
2. **Charte** : `src/styles/tokens.css` (§3.1 à l'identique), `base.css`, `composants.css`. Polices Syne, Inter, JetBrains Mono **auto-hébergées** en woff2 dans `src/assets/fonts/` (récupère les fichiers sous licence OFL depuis les dépôts officiels ; l'intendant vérifie la licence et la note dans `src/assets/fonts/LICENCES.md`).
3. **Composants** : `logo.js` (§3.3, SVG inline + favicon SVG), `iso.js` (§3.4 : serveur, serveur fissuré, cadenas, écran, bouclier, cube ; palettes rouge / bleu / violet ; lévitation désactivée si `prefers-reduced-motion`), `navbar.js` (barre de navigation unique de §4.1, en version visiteur et connectée ; la version connectée peut afficher des valeurs factices pour l'instant), `pied-de-page.js`.
4. **Routeur** maison (§4) avec `history.pushState`, gestion du bouton retour, titre de page mis à jour, fichier `_redirects`.
5. **Écran « PC uniquement »** sous 1024 px de large (§3.5).
6. **Pages** :
   - Accueil `/` : reproduire `maquettes/Main.dc.html` le plus fidèlement possible (scène 3D du héros, aperçu de salle, bandeau d'atouts, section « Deux camps », « Comment ça marche », parcours, bandeau légal, appel à l'action, pied de page). Les boutons qui mènent à des pages pas encore faites pointent vers leur route (la 404 s'affichera pour l'instant).
   - `/charte` : charte éthique (texte court et clair : autorisation obligatoire, cibles fictives, pas d'usage contre de vrais systèmes, signalement des failles du site lui-même).
   - `/mentions-legales` : structure standard française avec `[À COMPLÉTER]` pour les informations de l'éditeur et de l'hébergeur.
   - 404 avec objet 3D.
7. **`_headers`** avec la CSP et les en-têtes de §11 (mets `https://<projet>.supabase.co` en commentaire pour l'instant, le lot 3 le remplira).
8. **Serveur de dev** : un petit `scripts/serveur-dev.js` en Node **sans dépendance** (module `http` natif) qui sert le dossier et renvoie `index.html` pour les routes inconnues. `npm run dev` le lance.
9. **Tests** : `node --test` sur le routeur (correspondance des routes, paramètres `:slug`) ; Playwright : l'accueil s'affiche, aucun message d'erreur dans la console, la 404 s'affiche sur une route inconnue, l'écran « PC uniquement » s'affiche à 900 px de large. `TEST_CMD` = `npm test` qui lance les deux.

## Critères d'acceptation
- Capture Playwright de l'accueil à 1440 px de large, comparée par le contrôleur à `.equipe/references/` : mêmes sections, mêmes couleurs, mêmes objets 3D.
- Zéro style ou script en ligne dans le HTML final (la CSP passe sans erreur dans la console).
- Aucune dépendance installée à part `@playwright/test` (§5.2).
- Navigation au clavier possible sur toute la page d'accueil.
- Le titre du héros « Entre. Casse. Comprends. » est **entièrement visible** à 1280 px et à 1440 px de large : aucun mot coupé ni recouvert par la scène 3D (test Playwright qui compare la boîte du titre à celle de la scène, plus vérification sur capture). Taille de référence : 84 px, sur une seule ligne par mot.

## Ne fais pas
- Pas de Supabase, pas de connexion, pas de moteur de terminal ou de SIEM (lots suivants).
- Pas de framework, pas d'outil de build, pas de CDN.
- Pas d'orange.

## Fin de mission
Mets à jour `.equipe/rapport.md` (§14). Commit sur la branche `clyde/lot-0-socle`. Ne fusionne pas, ne pousse pas.
