# WoW Forever Toolkit — version complète 0.8

Projet communautaire statique bilingue (français/anglais), compatible GitHub Pages.

## Contenu
- `index.html` : page d'accueil et cartes des outils.
- `style.css` : design responsive.
- `app.js` : traduction FR/EN et suivi local du personnage.
- `talents.html` : calculateur de talents Mage Givre WoW Forever, rangs, effets, prérequis, budget de points et lien de partage.
- `bis.html` : guide d'équipement BiS Mage Givre niveau 45, adapté Alliance, avec zones de farm, PNJ, coordonnées, quêtes, donjons et indications sur les drops incertains.
- `armurerie.html` : nouvelle page d'armurerie avec un visualiseur de personnage WoW 3D intégré, race, sexe, animations et test d'objets via l'outil tiers.
- `README.md` : documentation.
- `LICENSE` : licence MIT pour le code du projet.

## Armurerie 3D — limites de la première version
Le modèle 3D est fourni par le projet open source `classic-wow-model-viewer` de JollyGrin, intégré depuis sa démo publique Chronicle. Le projet annonce une compatibilité avec les modèles WoW Classic 1.12.x. Les fichiers de modèles sont hébergés par le projet tiers : ils ne sont pas inclus dans cette archive. Le rendu peut donc nécessiter une connexion Internet et dépend de la disponibilité du service tiers.

Cette première version n'importe pas encore automatiquement les personnages WoW Forever et ne garantit pas l'affichage des objets personnalisés de Forever. Les tests d'objets se font dans le visualiseur externe via leur ID. La synchronisation avec les emplacements BiS et la sauvegarde de tenues sont prévues pour une évolution ultérieure.

Projet tiers : https://github.com/JollyGrin/turtle-wow-model-viewer
Démo intégrée : https://jollygrin.github.io/turtle-wow-model-viewer/chronicle/

## Publication GitHub Pages
Décompresser l'archive et téléverser **tous les fichiers à la racine du dépôt** (`main`, `/ (root)`). Ne pas téléverser le dossier parent qui contient les fichiers : les fichiers doivent être directement visibles à la racine.

## Notes sur les données
Les sources d'équipement sont recoupées avec ForeverWoW.gg, WoWhead Forever et les bases communautaires WoW Forever. Les emplacements hérités de Classic ou signalés non confirmés sont explicitement indiqués dans le guide.

Les données du calculateur Frost doivent être vérifiées en jeu avant publication : les données du serveur peuvent évoluer. Les icônes sont chargées depuis Wowhead et nécessitent une connexion Internet.

Le suivi de personnage est stocké localement dans le navigateur via `localStorage`.
