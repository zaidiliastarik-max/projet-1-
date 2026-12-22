# Plume pour iPhone

L'appli reprend le site (branche `gh-pages`) et y ajoute ce que le site ne sait pas faire :
rappel quotidien, vibrations, sauvegarde par la feuille de partage, copie durable de la progression, polices incluses.
Pour mettre l'appli à jour, on modifie donc le site, puis on relance l'envoi vers TestFlight.

- `src/` : partie iPhone. `scripts/build-www.mjs` : assemble le site et cette partie dans `www/`.
- `ios/` : projet Xcode. `app-store/` : textes et captures pour la fiche.
- `.github/workflows/ios.yml` : à chaque envoi sur `ios`, un Mac de GitHub compile l'appli, la lance dans un simulateur et vérifie qu'elle fonctionne.

## Mettre l'appli sur l'iPhone, étape par étape

1. **Compte Apple Developer** (payant, chaque année) : https://developer.apple.com/programs/enroll/ . Avec un compte individuel, le nom légal est affiché comme vendeur.
2. **Identifiant** : sur https://developer.apple.com/account/resources/identifiers , bouton +, « App IDs », « App », Bundle ID explicite `com.plumecoach.app`. S'il est déjà pris, il faut le changer dans `capacitor.config.json`, dans `project.pbxproj` et dans `ios.yml`. Il devient définitif après le premier envoi.
3. **Fiche de l'appli** : sur https://appstoreconnect.apple.com , « Apps », +, « Nouvelle app » : iOS, français, un nom de `app-store/fiche.md`, l'identifiant ci-dessus, SKU `plume1`.
4. **Clé d'envoi** : App Store Connect, « Utilisateurs et accès », « Intégrations », « API App Store Connect », clé d'équipe avec le rôle **Admin** (nécessaire pour la signature automatique). Le fichier `.p8` ne se télécharge qu'une fois. Il ne doit jamais être mis dans le code ni dans une conversation.
5. **Protéger puis enregistrer les secrets** : dans ce dépôt, Settings, Environments, New environment, nom `apple`. Dans « Deployment branches », n'autoriser que la branche `ios`. Puis « Add environment secret » :
   - `APPSTORE_API_KEY` : tout le contenu du fichier `.p8`
   - `APPSTORE_KEY_ID` : identifiant de la clé
   - `APPSTORE_ISSUER_ID` : « Issuer ID » affiché au-dessus des clés
   - `APPLE_TEAM_ID` : « Team ID » sur https://developer.apple.com/account
6. **Envoyer** : lancer le workflow « Appli iPhone » sur la branche `ios` avec l'option TestFlight cochée. GitHub n'affiche le bouton « Run workflow » que si le fichier existe aussi sur la branche principale : sinon, demander à Claude de le faire.
7. **Installer** : dans App Store Connect, onglet TestFlight, s'ajouter comme testeur interne, puis ouvrir l'appli TestFlight sur l'iPhone. Une version y dure 90 jours.
8. **App Store** : remplir la fiche avec `app-store/`, puis envoyer en validation.
