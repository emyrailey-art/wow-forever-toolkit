# WoW Forever Toolkit — version complète 0.9

Projet communautaire statique bilingue (français/anglais), compatible GitHub Pages.

## Contenu
- `index.html` : page d'accueil et cartes des outils.
- `style.css` : design responsive.
- `app.js` : traduction FR/EN et suivi local du personnage.
- `talents.html` : calculateur de talents Mage Givre WoW Forever, rangs, effets, prérequis, budget de points et lien de partage.
- `bis.html` : guide d'équipement BiS Mage Givre niveau 45, adapté Alliance, avec zones de farm, PNJ, coordonnées, quêtes, donjons et indications sur les drops incertains.
- `armurerie.html` : armurerie 3D, recherche de personnage Forever par prénom/nom et génération du lien direct vers la fiche Blizzard selon la région.
- `README.md` : documentation.
- `LICENSE` : licence MIT pour le code du projet.

## Armurerie 3D — limites de la première version
Le modèle 3D est fourni par le projet open source `classic-wow-model-viewer` de JollyGrin, intégré depuis sa démo publique Chronicle. Le projet annonce une compatibilité avec les modèles WoW Classic 1.12.x. Les fichiers de modèles sont hébergés par le projet tiers : ils ne sont pas inclus dans cette archive. Le rendu peut donc nécessiter une connexion Internet et dépend de la disponibilité du service tiers.

La version 0.9 ajoute une recherche intégrée qui construit le lien de profil Blizzard à partir du prénom, du nom et de la région. Forever n'a pas de royaume : le choix du mode JcJ/Normal sert d'indication et n'entre pas dans l'adresse du profil. Les profils publics apparaissent à partir du niveau 10 après une déconnexion.

L'import automatique des données dans le Toolkit n'est pas activé : l'API Blizzard nécessite un jeton obtenu côté serveur. Il ne faut jamais placer un secret OAuth dans les fichiers publics d'un dépôt GitHub. Le bouton Classic Armory reste disponible en complément. Le visualiseur 3D séparé ne se synchronise pas encore avec l'équipement importé et les objets personnalisés de Forever peuvent ne pas être reconnus.

Projet tiers : https://github.com/JollyGrin/turtle-wow-model-viewer
Démo intégrée : https://jollygrin.github.io/turtle-wow-model-viewer/chronicle/

## Publication GitHub Pages
Décompresser l'archive et téléverser **tous les fichiers à la racine du dépôt** (`main`, `/ (root)`). Ne pas téléverser le dossier parent qui contient les fichiers : les fichiers doivent être directement visibles à la racine.

## Notes sur les données
Les sources d'équipement sont recoupées avec ForeverWoW.gg, WoWhead Forever et les bases communautaires WoW Forever. Les emplacements hérités de Classic ou signalés non confirmés sont explicitement indiqués dans le guide.

Les données du calculateur Frost doivent être vérifiées en jeu avant publication : les données du serveur peuvent évoluer. Les icônes sont chargées depuis Wowhead et nécessitent une connexion Internet.

Le suivi de personnage est stocké localement dans le navigateur via `localStorage`.
