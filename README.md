# Contrôle Routeur — APK Android

Application Capacitor (appId `ma.ayoub.controleur`) de contrôle local d'un routeur Wi-Fi/4G :
connexion admin avec IP modifiable (défaut 192.168.0.1), mot de passe stocké uniquement sur le téléphone,
appareils connectés, blocage MAC, speed test + historique, batterie/signal, SMS SIM, quota data,
band lock, mode nuit, Wi-Fi invités, redémarrage. Appels HTTP directs vers l'API goform du routeur
(style goform) depuis le réseau local — c'est pour cela qu'un APK est nécessaire (un navigateur HTTPS bloque le HTTP local).
Les fonctions non supportées par un firmware affichent l'erreur honnêtement, avec bouton « Ouvrir admin routeur ».

## Publier l'APK via GitHub (étapes)
1. Créer un dépôt GitHub **privé** (ex. `Controle-Routeur`).
2. Pousser tout le contenu de ce dossier à la racine du dépôt.
3. Dans GitHub : **Add file → Create new file**, nom exact `.github/workflows/build-apk.yml`,
   coller le contenu de `build-apk.yml.txt`, Commit.
4. Onglet **Actions** → attendre le build vert → télécharger l'artifact **controle-routeur-debug-apk**.
5. Installer `app-debug.apk` sur le téléphone (autoriser les sources inconnues si demandé).
   Signature debug fixe : les mises à jour s'installent par-dessus sans désinstaller.

## Utilisation
Être connecté au Wi-Fi du routeur, saisir son IP + admin + mot de passe, Se connecter.
