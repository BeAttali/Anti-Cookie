# Bloqueur de Cookies Automatique

Extension de navigateur qui refuse automatiquement les bannières de cookies, nettoie les murs de cookies (cookie walls) et supprime les effets de flou utilisés pour masquer le contenu.

## Fonctionnalités

- Détecte et clique automatiquement sur les boutons "Refuser" / "Tout refuser" des bannières de cookies (FR/EN)
- Si aucun bouton de refus direct n'est trouvé, ouvre le panneau "Gérer les choix" et désactive les options non essentielles
- Supprime les murs de cookies (overlays) qui bloquent la lecture du contenu et débloque le défilement de la page
- Supprime les effets de flou (`filter: blur`) appliqués sur le contenu
- Affiche une petite notification discrète confirmant l'action

## Installation manuelle

Cette extension n'est pas publiée sur un store officiel. Voici comment l'installer toi-même.

### Google Chrome / Microsoft Edge / tout navigateur basé sur Chromium

1. Télécharge ce dépôt (bouton **Code > Download ZIP**, ou `git clone`) et dézippe-le quelque part sur ton ordinateur
2. Ouvre `chrome://extensions` (ou `edge://extensions` sur Edge)
3. Active le **Mode développeur** (interrupteur en haut à droite)
4. Clique sur **Charger l'extension non empaquetée**
5. Sélectionne le dossier contenant `manifest.json`

L'extension est maintenant active. Chrome/Edge affichera un bandeau rappelant que des extensions en mode développeur sont actives — c'est normal et sans danger, c'est juste un rappel de sécurité du navigateur.

### Firefox (installation temporaire)

1. Télécharge et dézippe le dépôt comme ci-dessus
2. Ouvre `about:debugging#/runtime/this-firefox`
3. Clique sur **Charger un module complémentaire temporaire**
4. Sélectionne le fichier `manifest.json` dans le dossier

⚠️ Sur Firefox, ce mode est **temporaire** : l'extension sera désactivée à la fermeture du navigateur et devra être rechargée à chaque session. Pour une installation permanente sur Firefox, il faudrait passer par addons.mozilla.org (signature requise par Mozilla).

## Mise à jour

Comme l'extension n'est pas sur un store, les mises à jour ne sont pas automatiques. Pour mettre à jour : retélécharge le dépôt et répète l'étape "Charger l'extension non empaquetée" (Chrome/Edge te demandera de recharger l'extension après modification des fichiers).

## Confidentialité

Cette extension ne collecte, ne transmet, ni ne stocke aucune donnée. Tout le traitement (détection et clic sur les boutons de cookies, nettoyage du DOM) se fait localement dans ton navigateur.

## Limites connues

- Les bannières de cookies chargées dans une `<iframe>` (certains CMP comme Quantcast/TCF) ne sont pas encore prises en charge
- Les heuristiques de détection (texte des boutons, z-index, couverture d'écran) peuvent occasionnellement se tromper sur des sites avec une structure inhabituelle
