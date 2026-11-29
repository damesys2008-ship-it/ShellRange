# Mission — Lot 6 : audit de sécurité et préparation de la mise en ligne

> 🔒 **Mission sensible : cochez « Jamais de relève ».**

## Contexte
Projet ShellRange, toutes les fonctionnalités v1 sont faites. Lis **uniquement** dans `CAHIER_DES_CHARGES.md` : §5.2, §10, §11, §12, §14.

## Objectif
Faire de ShellRange un site exemplaire côté sécurité avant sa mise en ligne, puis préparer le déploiement.

## À faire
1. **Audit complet**, consigné dans `docs/AUDIT_SECURITE.md` (format : constat, gravité, preuve, correctif, statut) :
   - RLS et RPC (tentatives de lecture de `reponses`, d'écriture directe sur `progression`, d'accès aux notes d'un autre, de contournement de la limite de tentatives) ;
   - XSS dans chaque point d'affichage (pseudo, notes, saisie du terminal, réponses, navigateur simulé, e-mail simulé) ;
   - fuite de réponses côté client (bundle, réseau, `localStorage`, messages d'erreur) ;
   - CSP effective (aucune violation dans la console sur toutes les pages) ;
   - dépendances : versions, empreintes, avis de sécurité ;
   - énumération de comptes à l'inscription et au mot de passe oublié.
2. **Corrige** tout ce qui est critique ou élevé, avec un test de non-régression pour chaque correctif.
3. **Page `/securite`** : politique de divulgation responsable (comment signaler une faille du site, ce qui est autorisé et interdit, remerciements) + fichier `/.well-known/security.txt`.
4. **Déploiement** : `docs/DEPLOIEMENT.md` pas à pas pour Dan (Cloudflare Pages relié au dépôt GitHub, dossier de sortie, vérification des en-têtes après déploiement, nom de domaine `shellrange.com`, URL de redirection de Supabase Auth).
5. **README.md** du dépôt, en anglais pour GitHub et en français en dessous : présentation, captures, stack, lancer en local, sécurité (sans aucune réponse), licence.
6. Lighthouse (Chrome DevTools MCP) sur l'accueil, le catalogue et une salle : accessibilité ≥ 95, bonnes pratiques ≥ 95.

## Critères d'acceptation
- Plus aucune faille critique ou élevée ouverte dans l'audit.
- Tous les tests verts.

## Ne fais pas
- Ne déploie rien toi-même, ne pousse rien : Dan déploie en suivant `docs/DEPLOIEMENT.md`.

## Fin de mission
`.equipe/rapport.md` à jour. Branche `clyde/lot-6-securite`. Ne fusionne pas, ne pousse pas.
