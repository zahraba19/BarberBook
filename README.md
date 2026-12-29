# 💈 BarberBook - Application Mobile de Réservation de Barbiers

> **Projet Académique / Scolaire**  
> Application mobile réalisée avec **React Native**, **Expo** (JavaScript pur, sans TypeScript) et gérée exclusivement avec **Yarn**.  
> Interface utilisateur 100% en **français**, adoptant un design moderne **Dark & Gold** (Noir et Or).

---

## 🎯 Objectif du Projet

**BarberBook** permet aux clients de trouver des salons de barbier réputés, de consulter leurs prestations et grilles tarifaires en Dinars Tunisiens (TND), et de réserver un créneau horaire précis sur les 7 prochains jours, le tout sans avoir besoin de téléphoner ni de créer un compte.

---

## 📱 Écrans de l'Application

L'architecture respecte scrupuleusement la contrainte de simplicité (5 écrans et 2 composants réutilisables) :

1. **Accueil (`HomeScreen.js`)** :
   - Barre de recherche instantanée (filtrage par nom de barbier, nom de salon ou ville).
   - Filtres rapides par ville sous forme de puces (Tunis, La Marsa, Sousse, Sfax, Ariana, Bizerte).
   - Cartes de présentation des barbiers avec photo, note moyenne, avis, localisation et tarif minimum (*« À partir de X TND »*).

2. **Détail du barbier (`BarberDetailScreen.js`)** :
   - Grande photo de couverture et note clients.
   - Adresse complète du salon et description du savoir-faire.
   - Liste complète des prestations avec durée en minutes et tarifs en TND.
   - Bouton d'action direct *« Réserver un créneau »*.

3. **Réservation (`BookingScreen.js`)** :
   - **Étape 1** : Sélection interactive de la prestation désirée.
   - **Étape 2** : Choix de la date parmi les 7 prochains jours (générés dynamiquement à partir d'aujourd'hui).
   - **Étape 3** : Sélection du créneau horaire (de 09:00 à 18:00 toutes les 30 minutes).
   - **Gestion dynamique de la disponibilité** : Tout créneau déjà réservé apparaît automatiquement en **grisé (barré)** avec la mention *"Complet"* et devient impossible à sélectionner.
   - **Validation du formulaire** : Le bouton de confirmation exige impérativement la sélection d'un service, d'une date et d'un créneau valide.

4. **Confirmation (`ConfirmationScreen.js`)** :
   - Badge de validation animé avec message de félicitations.
   - Ticket récapitulatif complet : Référence unique, barbier, adresse, date, heure exacte, prestation et montant total en TND à régler sur place.
   - Raccourcis vers l'accueil ou vers la liste des réservations.

5. **Mes Réservations (`MyBookingsScreen.js`)** :
   - Onglet dédié affichant l'historique et les réservations à venir de l'utilisateur.
   - Bouton **« Annuler ce rendez-vous »** avec boîte de dialogue de confirmation native (`Alert`).
   - L'annulation libère immédiatement le créneau dans toute l'application.
   - État vide soigné invitant à explorer les barbiers si aucune réservation n'est active.

---

## 🛠️ Stack Technique

- **Framework** : React Native avec **Expo** (SDK 51)
- **Langage** : JavaScript pur (ES6+, clean & commenté)
- **Gestionnaire de paquets** : **Yarn** exclusivement (`yarn add`, `yarn install`, `yarn start`)
- **Navigation** : React Navigation v6 (Stack Navigator + Bottom Tabs Navigator)
- **Gestion d'état** : React Context API (`BookingContext.js`)
- **Persistance des données** : `@react-native-async-storage/async-storage` (les réservations restent enregistrées même après fermeture complète de l'application)
- **Icônes** : `@expo/vector-icons` (Ionicons)
- **Style** : StyleSheet React Native native avec palette centralisée Noir & Or (`src/theme/colors.js`)

---

## 📂 Structure du Projet

```text
barber-book/
├── App.js                         # Point d'entrée avec Providers et StatusBar
├── app.json                       # Métadonnées Expo (thème sombre, nom, orientation)
├── babel.config.js                # Configuration Babel pour Expo
├── package.json                   # Dépendances du projet
├── yarn.lock                      # Verrou des versions Yarn
├── .yarnrc                        # Paramétrage de compatibilité Yarn
├── README.md                      # Présentation et documentation du projet
│
└── src/
    ├── context/
    │   └── BookingContext.js      # Contexte React & persistance AsyncStorage
    │
    ├── data/
    │   └── barbers.js             # 6 barbiers, services, créneaux et utilitaires de dates
    │
    ├── components/
    │   ├── BarberCard.js          # Carte visuelle du barbier pour l'accueil
    │   └── ServiceItem.js         # Ligne de prestation (mode affichage & mode sélection)
    │
    ├── screens/
    │   ├── HomeScreen.js           # 1. Accueil & recherche
    │   ├── BarberDetailScreen.js   # 2. Fiche détaillée du salon
    │   ├── BookingScreen.js        # 3. Formulaire de réservation en 3 étapes
    │   ├── ConfirmationScreen.js   # 4. Écran de confirmation & récapitulatif
    │   └── MyBookingsScreen.js     # 5. Onglet "Mes Réservations" avec annulation
    │
    ├── navigation/
    │   └── AppNavigator.js        # Configuration Navigation (Tabs + Stack)
    │
    └── theme/
        └── colors.js              # Palette graphique Dark & Gold (#0F0F11, #D4AF37)
```

---

## 🚀 Guide d'Installation et d'Exécution

> **Note importante** : Toutes les commandes doivent être exécutées avec **Yarn** (ne pas utiliser npm).

### 1. Cloner ou ouvrir le projet
Naviguez dans le dossier du projet :
```bash
cd barber-book
```

### 2. Installer les dépendances avec Yarn
```bash
yarn install
```

### 3. Lancer le serveur de développement Expo
```bash
yarn start
```
*(ou `yarn expo start`)*

---

## 📲 Tester sur votre téléphone avec Expo Go

1. **Téléchargez l'application Expo Go** :
   - Sur Android : via le [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - Sur iPhone : via l'[App Store](https://apps.apple.com/app/expo-go/id982107779)
2. Assurez-vous que votre téléphone et votre ordinateur sont connectés au **même réseau Wi-Fi** (ou lancez `yarn start --tunnel` si vous êtes sur des réseaux différents ou en partage de connexion 4G/5G).
3. **Scannez le code QR** affiché dans votre terminal :
   - **Android** : Ouvrez l'application **Expo Go** et appuyez sur *« Scan QR code »*.
   - **iOS (iPhone)** : Ouvrez l'application **Appareil photo**, pointez vers le QR code et appuyez sur la bannière jaune Expo Go.
4. L'application se charge instantanément sur votre téléphone !

---

## 🎓 Points Clés pour la Présentation en Classe

- **Architecture sans backend** : Utilisation astucieuse d'un fichier source centralisé (`data/barbers.js`) combiné avec le stockage local asynchrone (`AsyncStorage`) pour simuler une persistance en base de données sans complexité inutile.
- **Réactivité en temps réel** : Dès qu'une réservation est validée, le créneau horaire concerné est immédiatement bloqué pour ce barbier. Si la réservation est annulée, le créneau redevient instantanément sélectionnable.
- **Expérience Utilisateur (UX) soignée** :
  - Thème sombre luxueux avec contraste élevé respectant les normes d'accessibilité.
  - Retours visuels clairs (puces sélectionnées en doré, créneaux complets grisés et barrés).
  - Validation de formulaire robuste pour empêcher toute erreur de saisie.
