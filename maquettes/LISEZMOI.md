# Maquettes ShellRange (référence visuelle)

Ces fichiers sont les **sources des maquettes validées par Dan**. Ils servent de référence pour :
- la mise en page de chaque écran ;
- les textes exacts ;
- les couleurs, tailles, espacements, rayons ;
- les coordonnées des objets 3D isométriques (balises `<polygon>` et `<path>` des `<svg>`).

| Fichier | Écran |
|---|---|
| `Main.dc.html` | Accueil |
| `Catalogue.dc.html` | Catalogue des salles |
| `Salle.dc.html` | Salle offensive (consignes + terminal) |
| `SalleDefense.dc.html` | Salle défensive (consignes + console SIEM) |
| `Profil.dc.html` | Profil et progression |
| `Logos.dc.html` | Pistes de logo — **la n° 02 (cube) est celle retenue** |

## ⚠️ Ce ne sont pas des fichiers à copier tels quels
Ils sont écrits dans le format interne de l'outil de maquettes :
- `{{ variable }}`, `<sc-for>`, `<sc-if>`, `<x-dc>`, `<helmet>` et la classe `DCLogic` **n'existent pas** dans ShellRange ;
- les styles sont en ligne (`style="…"`) alors que la CSP de ShellRange les interdit (§11 du cahier des charges).

Il faut **reproduire** le rendu avec le code de ShellRange (HTML + CSS dans `src/styles/` + modules JS), pas copier la syntaxe.

Les captures PNG de chaque écran sont aussi fournies à Clyde via `/images` (dossier `.equipe/references/`).
