# Configuration Cloudflare — WoW Forever Toolkit v1.0

Ce guide accompagne `worker.js`. Les identifiants Blizzard doivent être stockés dans Cloudflare comme **Secrets**.

## A. Créer les identifiants Blizzard

1. Ouvrir https://develop.battle.net/access/clients
2. Créer un client OAuth.
3. Nom : `WoW Forever Toolkit`.
4. Le flux utilisé est `client_credentials` : aucun redirect URI n'est requis.
5. Copier le Client ID et le Client Secret. Ne les publier nulle part.

## B. Déployer le Worker

1. Ouvrir https://dash.cloudflare.com/
2. Aller dans **Workers & Pages** puis créer un Worker.
3. Ouvrir l'éditeur de code du Worker.
4. Remplacer le code par tout le contenu de `worker.js`.
5. Cliquer sur **Deploy**.

## C. Ajouter les secrets

Dans le Worker : **Settings** → **Variables and Secrets** → ajouter deux variables de type **Secret** :

- `BLIZZARD_CLIENT_ID`
- `BLIZZARD_CLIENT_SECRET`

Enregistrer les changements. Si Cloudflare le demande, redéployer le Worker.

## D. Relier le site

1. Copier l'URL `https://...workers.dev` affichée par Cloudflare.
2. Ouvrir `https://emyrailey-art.github.io/wow-forever-toolkit/armurerie.html`.
3. Coller l'URL dans le champ « Adresse de ta passerelle Cloudflare ».
4. Cliquer sur « Enregistrer », puis lancer la recherche de Dr Gang.

Pour vérifier le Worker avant de le relier, ouvrir son URL dans un navigateur. Il doit afficher un petit JSON indiquant `status: ok`.

## Dépannage

- **401/403 côté Worker** : vérifier les deux secrets et que le client Blizzard est actif.
- **Personnage introuvable (404)** : vérifier l'orthographe, la région, le niveau 10 minimum, la déconnexion récente et les paramètres de confidentialité Battle.net.
- **Erreur CORS** : vérifier que le site est bien ouvert depuis `https://emyrailey-art.github.io` et que l'URL Worker est exacte.
- **Données partielles** : certains endpoints Forever peuvent être temporairement absents ou renvoyer 404. Le profil principal reste affiché si lui est disponible.

Le Worker ne stocke pas de profil de joueur. Il transmet les données retournées par Blizzard au navigateur et ne renvoie jamais les identifiants OAuth.
