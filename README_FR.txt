QUATUOR PRODUCTION HUB — PROTOTYPE 0.1

CONTENU
- Interface mobile responsive.
- Manifest PWA et service worker (installation/cache des fichiers statiques).
- Navigation de démonstration.
- Données fictives uniquement.

IMPORTANT
Ce prototype n'est PAS connecté à Google Sheets.
Il ne comporte PAS encore de connexion Google ni de contrôle d'accès réel.
Ne publiez aucune donnée personnelle ou financière dans cette version.

ARCHITECTURE CIBLE
1. Hébergement HTTPS statique (ex. GitHub Pages).
2. Google Identity Services pour authentifier chaque membre.
3. Vérification du jeton Google côté serveur, puis contrôle d'une liste blanche d'adresses autorisées.
4. API serveur Apps Script pour lire/écrire dans Google Sheets.
5. Notifications e-mail Apps Script avec journal anti-doublon.

SÉCURITÉ
Ne pas utiliser uniquement Session.getActiveUser().getEmail() dans une web app exécutée en tant que propriétaire : Google précise que cette adresse peut être vide dans ce contexte.
Le serveur doit vérifier le jeton Google (signature, audience, issuer, expiration) avant d'autoriser l'accès.

TEST LOCAL
Servir ce dossier sur localhost ou HTTPS. L'installation PWA ne fonctionne pas en ouvrant simplement index.html en file://.
Exemple : python -m http.server 8000 puis http://localhost:8000

PROCHAINES ÉTAPES
- Créer le classeur de données et ses onglets.
- Récupérer les quatre adresses Google.
- Créer/configurer le projet Google Cloud et le client OAuth.
- Développer le backend sécurisé.
- Raccorder les écrans aux données réelles.
- Tester les droits, les notifications et l'installation sur Android/iPhone.
