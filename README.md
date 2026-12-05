# WoW Forever Toolkit — version complète 0.5

Projet communautaire statique bilingue (français/anglais), compatible GitHub Pages.

## Contenu
- `index.html` : page d'accueil et cartes des outils.
- `style.css` : design responsive.
- `app.js` : traduction FR/EN et suivi local du personnage.
- `talents.html` : calculateur de talents Mage Givre WoW Forever, rangs, effets, prérequis, budget de points et lien de partage.
- `bis.html` : guide d’équipement BiS Mage Givre niveau 45, adapté Alliance, avec alternatives et sources de butin.
- `README.md` : documentation.
- `LICENSE` : licence MIT pour le code du projet.

## Publication GitHub Pages
Décompresser l'archive et téléverser **tous les fichiers à la racine du dépôt** (`main`, `/ (root)`). Ne pas téléverser le dossier parent qui contient les fichiers : les fichiers doivent être directement visibles à la racine.

## Notes sur les données
Les données du calculateur Frost sont basées sur les références publiques WoW Forever / MaxDPS consultées en décembre 2026. Vérifier les tooltips en jeu avant d'utiliser un build en raid ou en PvP : les données du serveur peuvent évoluer. Les icônes sont chargées depuis Wowhead et nécessitent une connexion Internet.

Le suivi de personnage est stocké localement dans le navigateur via `localStorage`.
