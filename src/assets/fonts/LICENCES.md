# Polices auto-hébergées

Trois familles, toutes sous **SIL Open Font License 1.1** (OFL) : usage, redistribution et auto-hébergement libres, y compris commerciaux, à condition de garder le texte de licence avec les fichiers (copies `OFL-*.txt` dans ce dossier) et de ne pas vendre les polices seules. Aucune ne déclare de « Reserved Font Name » (le texte OFL ne contient que la phrase type). Fichiers récupérés en HTTPS depuis les dépôts d'origine, extraits dans un dossier temporaire hors dépôt, aucun contenu exécuté. Vérifié le 2026-11-29.

| Fichier | Famille | Graisse | Taille | SHA-256 |
|---|---|---|---|---|
| `syne-700.woff2` | Syne Bold | 700 | 36 592 o | `bfa9374664bececb83fb266b3f449810be1c19c8bdddba88d02269508a0f67ed` |
| `syne-800.woff2` | Syne ExtraBold | 800 | 37 280 o | `2df5aa3e7e1539274619ecdb500a55baaba6c913cff1da48767cc4460f45b8ec` |
| `inter-400.woff2` | Inter Regular | 400 | 111 268 o | `e06f6b1bc553aaea4e4668023ed0ab0a147129c3107f511bc7d03d361b0ae085` |
| `inter-500.woff2` | Inter Medium | 500 | 114 348 o | `0ff3e94614e1493eb556314fd247ae6c4a85a7783b4cc86be539940cf83f2a48` |
| `inter-600.woff2` | Inter SemiBold | 600 | 114 812 o | `5cb7103e4e605989afebc03d989c79201e54b21b5183db33981f70db9178a301` |
| `jetbrains-mono-400.woff2` | JetBrains Mono Regular | 400 | 92 164 o | `a9cb1cd82332b23a47e3a1239d25d13c86d16c4220695e34b243effa999f45f2` |
| `jetbrains-mono-600.woff2` | JetBrains Mono SemiBold | 600 | 94 472 o | `918edad542a1da608fd2ba8daebaff9ac802309103fe760eed465b8b4e47faf1` |

Fichiers **statiques par graisse** (pas de variable) : aucun dépôt officiel ne publie de woff2 variable, et convertir un TTF variable demanderait un outil externe (non autorisé, §5.2). Total ≈ 601 Ko, à charger seulement ce qui sert (`font-display: swap`, `unicode-range` inutile).

## Sources
- **Syne** : © 2017 The Syne Project Authors (Bonjour Monde, Lucas Descroix, George Triantafyllakos). Dépôt officiel : https://gitlab.com/bonjour-monde/fonderie/syne-typeface (fichiers `fonts/webfonts/Syne-Bold.woff2` et `Syne-ExtraBold.woff2`, branche `master`, commit `e536e8f1a8724bf282da74bbae410f91231ce94c`, 2022-03-03 ; licence `OFL.txt` du même commit, identique au `master` actuel). Également distribuée par Google Fonts (`google/fonts`, `ofl/syne`, métadonnées « license: OFL »). **Écart avec la consigne** : le dépôt GitHub `bonjour-studio/syne` n'existe pas (404) ; la source officielle est ce dépôt GitLab.
- **Inter** : © 2016 The Inter Project Authors. https://github.com/rsms/inter, release **v4.1** (2024-11-16), archive `Inter-4.1.zip` (SHA-256 `9883fdd4a49d4fb66bd8177ba6625ef9a64aa45899767dde3d36aa425756b11e`), fichiers `web/Inter-Regular|Medium|SemiBold.woff2`. Licence : `LICENSE.txt` de l'archive (OFL 1.1 ; GitHub indique `OFL-1.1`).
- **JetBrains Mono** : © 2020 The JetBrains Mono Project Authors. https://github.com/JetBrains/JetBrainsMono, release **v2.304** (2023-01-14), archive `JetBrainsMono-2.304.zip` (SHA-256 `6f6376c6ed2960ea8a963cd7387ec9d76e3f629125bc33d1fdcd7eb7012f7bbf`), fichiers `fonts/webfonts/JetBrainsMono-Regular|SemiBold.woff2`. Licence : `OFL.txt` de l'archive (GitHub : `OFL-1.1`).

## Couverture des caractères
Testée dans Chromium (rendu de chaque caractère avec la police, comparé au rendu de repli) pour : `é è ê ë à â ä î ï ô ö û ù ü ç œ É È À Ç Œ « » ’ ' " … · – — → ← ● ✓ ✕ × & % ~ # $ @ _ >`.
- Toutes les polices : tous les caractères français (accents, œ, « », ’, …) sont présents.
- **Absents** : `●` (U+25CF), `✓` (U+2713), `✕` (U+2715) dans **Syne** ; `✕` dans **Inter**. `→` et `←` sont présents dans les trois familles. JetBrains Mono a tout.
- Emplacements de la maquette concernés : `● machine active` (mono, OK), « ● série 7 j » (pastille de la barre : prévoir Inter ou mono, OK), `✓ Juste` (Inter, OK). Ne jamais mettre `●`/`✓` dans un titre Syne.

## `@font-face` conseillé (dans `src/styles/base.css` ou `tokens.css`)
Chemin relatif depuis `src/styles/` ; un seul bloc par fichier, `font-display: swap`, `font-style: normal`.
```css
@font-face { font-family: "Syne"; font-weight: 700; font-style: normal; font-display: swap; src: url("../assets/fonts/syne-700.woff2") format("woff2"); }
@font-face { font-family: "Syne"; font-weight: 800; font-style: normal; font-display: swap; src: url("../assets/fonts/syne-800.woff2") format("woff2"); }
@font-face { font-family: "Inter"; font-weight: 400; font-style: normal; font-display: swap; src: url("../assets/fonts/inter-400.woff2") format("woff2"); }
@font-face { font-family: "Inter"; font-weight: 500; font-style: normal; font-display: swap; src: url("../assets/fonts/inter-500.woff2") format("woff2"); }
@font-face { font-family: "Inter"; font-weight: 600; font-style: normal; font-display: swap; src: url("../assets/fonts/inter-600.woff2") format("woff2"); }
@font-face { font-family: "JetBrains Mono"; font-weight: 400; font-style: normal; font-display: swap; src: url("../assets/fonts/jetbrains-mono-400.woff2") format("woff2"); }
@font-face { font-family: "JetBrains Mono"; font-weight: 600; font-style: normal; font-display: swap; src: url("../assets/fonts/jetbrains-mono-600.woff2") format("woff2"); }
```
Piles conseillées : `--police-titre: "Syne", system-ui, sans-serif;` `--police-texte: "Inter", system-ui, sans-serif;` `--police-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;`.
Notes : le CSS ne peut pas préciser `font-weight: 700 800` en plage (fichiers statiques, un bloc par graisse). Syne n'a que 700 et 800 : n'utiliser aucune autre graisse (le navigateur synthétiserait du gras). La CSP autorise `font-src 'self'`. Le serveur de dev doit servir `.woff2` en `font/woff2`.
