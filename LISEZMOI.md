# Guichet v2 — file d'attente multi-postes

## Contenu du dossier
- `index.html`, `manifest.json`, `sw.js`, `icon.svg`, `xlsx.full.min.js` → l'application (à héberger ensemble)
- `Code.gs` → le serveur partagé (à coller dans Google Apps Script)

## Comptes et droits
Chaque bénévole a son identifiant et un code PIN de 4 à 6 chiffres. Le nombre de comptes par rôle est libre, y compris zéro.

| Action | Accueil | Caisse | Service | Admin |
|---|:-:|:-:|:-:|:-:|
| Créer une fiche, mettre en file, supprimer un ticket non payé | ✔ | ✔ | | ✔ |
| Modifier une fiche bénéficiaire | | ✔ | | ✔ |
| Appeler, encaisser, annuler une étape | | ✔ | | ✔ |
| Remettre un colis (numéro attribué) | | ✔ | ✔ | ✔ |
| Rapports Excel | | ✔ | | ✔ |
| Gérer les comptes | | | | ✔ |

Sans poste « Service », la caisse remet elle-même les colis. Les totaux sont visibles par tous.

## Installation (une seule fois, environ 15 minutes)

### 1. Le serveur (Google Sheets + Apps Script)
1. Créez un Google Sheet **privé**, puis **Extensions > Apps Script**.
2. Collez tout `Code.gs`. En haut, renseignez `ADMIN_PIN_INITIAL` (4 à 6 chiffres).
3. Exécutez la fonction **`setup`** (bouton Exécuter) et acceptez les autorisations. Quatre onglets sont créés : Comptes, Fiches, File, Journal.
4. Effacez le PIN du script (`ADMIN_PIN_INITIAL = ""`). Vous le changerez ensuite depuis l'application.
5. **Déployer > Nouveau déploiement > Application Web** : Exécuter en tant que **Moi**, Accès **Tout le monde**. Copiez l'URL qui finit par `/exec`.

### 2. L'application
1. Mettez les 5 fichiers de l'application en ligne en HTTPS (GitHub Pages ou Netlify Drop, gratuits).
2. Pour éviter de saisir la longue adresse du serveur sur chaque téléphone, partagez ce lien :
   `https://VOTRE-SITE/index.html?s=ADRESSE_DU_SERVEUR_ENCODÉE`
   (collez l'URL `/exec` dans un encodeur d'URL, ou saisissez-la à la main dans l'écran de connexion). L'application demande confirmation avant d'accepter un serveur.
3. Sur Android, ouvrez le lien dans Chrome puis menu ⋮ > **Installer l'application**.
4. Connectez-vous avec `admin`, puis **Menu > Gérer les comptes** pour créer les comptes des bénévoles.

## Fonctionnement
- **File** : le numéro d'arrivée est attribué par le serveur (aucun doublon entre téléphones), remis à zéro chaque jour. Une personne ne peut être mise qu'une fois en file par jour.
- **Fiches** : une fiche par bénéficiaire (nom, prénom, montant, date de validité), réutilisée à chaque distribution. Toute modification est visible immédiatement sur tous les postes. Si deux postes modifient la même fiche en même temps, le second est prévenu et voit les valeurs à jour. Le montant déjà encaissé n'est pas modifié par une correction ultérieure de la fiche.
- **Étapes** : En attente → Appelé → Payé → Colis remis. Le numéro de colis est continu, tous samedis confondus, et n'est jamais réutilisé, même après une suppression.
- **Totaux** : « Aujourd'hui » et « Tout confondu » (colis remis, passages, bénéficiaires, distributions, montant encaissé), actualisés toutes les 5 secondes.
- **Rapports Excel** : Menu > Rapport du jour, ou Rapport complet (toutes distributions). Feuille Rapport (totaux en formules + détail par date) et feuille Détail.
- **Journal** : chaque action (qui, quoi, quand) est inscrite dans l'onglet Journal.

## Confidentialité (important)
La base contient les noms de personnes en difficulté et des montants d'aide : ce sont des données personnelles.
- Gardez le Google Sheet **privé** (ne le partagez pas en lecture/écriture à tous). L'onglet Comptes contient les empreintes des PIN.
- Ne publiez pas l'adresse du serveur. Elle est protégée par identifiant + PIN (5 essais faux bloquent le compte 5 minutes), mais préférez des PIN à 6 chiffres.
- Déconnectez-vous sur les téléphones partagés (Menu > Se déconnecter). La session expire d'elle-même après 12 h.
- Pensez à informer les bénéficiaires de l'usage de leurs données (RGPD).

## Limites à connaître
- **Connexion obligatoire** : les actions sont enregistrées sur le serveur. Hors réseau, l'application affiche « Hors ligne » et la dernière liste connue, mais n'enregistre rien.
- Chaque action prend 1 à 3 secondes (délai normal d'Apps Script) et les autres postes la voient en moins de 5 secondes.
- Quotas gratuits de Google : très largement suffisants pour quelques postes.

## Modifier le script plus tard
Après toute modification de `Code.gs` : **Déployer > Gérer les déploiements > ✏ > Version : Nouvelle version**. L'URL reste la même. Si vous perdez le PIN admin : renseignez `ADMIN_PIN_INITIAL`, exécutez `resetAdminPin`, puis effacez-le.
