# CONTEXTE & CAHIER DES CHARGES - WEBAPP NOTIFID (app.notifid.fr)

## 1. VISION GÉNÉRALE & STACK TECHNIQUE
- **Produit :** WebApp SaaS de fidélité dématérialisée (Apple Wallet / Google Wallet) pour commerçants et leurs clients finaux.
- **Stack :** React (Vite), React Router v6, Supabase (Auth + PostgreSQL), Tailwind CSS / CSS Modules (Inspiration UI : Shadcn UI).
- **Design System :** Thème clair ET thème sombre commutables (Light Mode obligatoire par défaut pour les pages publiques).

---

## 2. ARCHITECTURE DES ROUTES & AUTHENTIFICATION

### A. Gestion des Sessions & Sécurité
- **Authentification :** Gérée via Supabase Auth.
- **Durée de session :** Déconnexion automatique après 12 heures d'inactivité.
- **Protection des routes (Protected Routes) :** Les routes du tableau de bord nécessitent un token de session Supabase valide. Si la session est expirée ou absente, redirection automatique vers `/`.

### B. Arborescence des Routes

1. **`/` (Page d'accueil / Landing de choix) :**
   - Thème neutre/moderne.
   - Propose 2 choix explicites :
     * Bouton "Se connecter" -> Redirige vers `/login`.
     * Bouton "Retour au site vitrine" -> Redirige vers `https://www.notifid.fr`.

2. **`/login` (Connexion Commerçant) :**
   - Formulaire avec identifiant (Email) et Mot de passe.
   - Lien hypertexte "Mot de passe oublié ?" -> Redirige vers `/reset`.

3. **`/reset` (Réinitialisation Mot de passe) :**
   - Champ pour saisir l'email commerçant.
   - Envoi d'un mail de réinitialisation via Supabase Auth si le compte existe.

4. **`/client/:merchant_id` (Écran principal Post-Connexion - "Scan") :**
   - Nécessite d'être connecté.
   - Interface ultra-moderne (style Shadcn).
   - Au centre : Gros bouton principal **"SCAN"**.
   - Au clic sur "SCAN" : Ouverture de la caméra (lecteur de QR Code).
   - Dès détection du QR Code client : La caméra se ferme automatiquement et redirige vers la vue spécifique du client scanné (`/client/:merchant_id/:card_id`).

5. **`/client/:merchant_id/:card_id` (Page Client / Fiche de fidélité) :**
   - Fiche unique générée dynamiquement selon la carte scannable.
   - Reçoit du backend la variable du mode de fidélité du commerce (`tampons` ou `points`).

   **Si le commerce est en mode TAMPONS :**
   - Affichage du solde de tampons **EN DIRECT** (mise à jour temps réel / Supabase Realtime).
   - Boutons **[ +1 ]** et **[ -1 ]**.
   - Si le solde atteint le seuil requis : Option permettant au commerçant d'utiliser directement la carte cadeau / récompense en caisse sans qu'elle soit envoyée par mail, réinitialisant ainsi le solde.

   **Si le commerce est en mode POINTS :**
   - Champ numérique "Dépense (€)" à côté d'un bouton **"Valider"**.
   - Calcul et ajout automatique du nombre de points selon la règle définie par le commerçant.

   **Section Récompenses disponibles (Sous les crédits) :**
   - Si aucune récompense disponible : Afficher le texte *"Pas de récompense valide"*.
   - Si des récompenses sont disponibles : Afficher sous forme de cartes cliquables (ex: "5$ de bon d'achat" avec date d'expiration en petit au format `JJ/MM/AAAA`).
   - Au clic sur une récompense : Modal/Options pour (1) Consommer/Utiliser la récompense (ce qui la supprime) ou (2) Voir l'historique d'obtention et d'expiration (`JJ/MM/AAAA`).
   - Bouton **"+ Ajouter une récompense"** : Permet au commerçant d'attribuer manuellement une récompense personnalisée au client.

   **Section Statistiques du client :**
   - Graphique interactif (Recharts/Chart.js) :
     * Bouton à gauche pour basculer de graphique :
       1. Graphique 1 (Par défaut) : Nombre de passages par semaine.
       2. Graphique 2 : Nombre de cartes terminées / Récompenses obtenues par mois (ou Nombre de points attribués par mois en mode points).
     * Interactivité : Survol/clic sur un point du graphique ouvre une bulle d'information (ex: *"7 passages"*).
   - Sous le graphique : Affichage du **Nombre total de passages** et du **Nombre total de récompenses obtenues**.
   - Infos client : Adresse e-mail du client + Bouton **"Renvoyer la carte"** (déclenche l'envoi de la carte Wallet par mail).

6. **`/clients` (Vue Liste des clients) :**
   - Accessible via la barre de navigation.
   - Barre de recherche en haut : Filtrage dynamique par `ID Carte` ou par `E-mail client`.
   - Tableau complet listing clients : `ID Client`, `E-mail`, `Solde Tampons/Points`, `Nombre de récompenses valides non utilisées`.
   - Clic sur une ligne du tableau -> Redirige vers la page client `/client/:merchant_id/:card_id`.

7. **`/dashboard` (Tableau de bord Global du commerce) :**
   - Graphique principal global : Nombre de passages de cartes sur l'ensemble de l'établissement avec filtres par `Jour`, `Mois`, ou `Année`.
   - Graphique secondaire global : Nombre total de récompenses distribuées avec filtres `Jour`, `Mois`, ou `Année`.

8. **`/notifications` (Centre de Notifications Push) :**
   - Compteur en haut : *"Notifications restantes ce mois-ci"* (Ex: 1/semaine pour l'offre Essentials).
   - Champ de saisie texte pour le message Push (limité à **120 caractères**).
   - Bouton **"Envoyer"** avec modal/fenêtre de confirmation [ Confirmer / Annuler ].
   - Envoie la notification Push aux cartes installées dans les Wallets.

9. **`/new_card/:merchant_id` (Page publique de capture e-mail / Scan Comptoir) :**
   - Indépendante, sans besoin de connexion commerçant.
   - Thème **Clair obligatoire**, design épuré et moderne.
   - Logo du commerce en haut.
   - Formulaire : Champ `"Entrez votre adresse e-mail"` + Bouton `"Obtenir ma carte"`.
   - Page de retour (Confirmation de succès ou Message d'échec).

---

## 3. HEADER & NAVIGATION COMMERÇANT
- **En haut à gauche :** Logo NotiFid.
- **En haut à droite :** Menu "Hamburger" (3 traits) ouvrant un tiroir latéral / drawer avec les liens :
  1. `Scanner un QR Code`
  2. `Liste des Clients`
  3. `Dashboard Global`
  4. `Envoyer une Notification`
  5. `Déconnexion`