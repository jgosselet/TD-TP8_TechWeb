# SuperHeroManager

> Projet full-stack MERN (MongoDB, Express, React, Node.js) réalisé dans le cadre du module de Technologie du Web. L'application permet de gérer une base de données de super-héros, avec authentification JWT, gestion des rôles, et upload de fichiers.

## Contexte

Ce projet met en œuvre une application web complète, incluant un frontend React, une API REST backend, et une base de données MongoDB, pour gérer une collection de super-héros importée d'un fichier JSON.


-----

## Fonctionnalités

  * **Authentification :** Système complet de connexion avec **JSON Web Tokens (JWT)**.
  * **Gestion des Rôles (Bonus) :**
      * **Visiteur :** Ne peut accéder qu'aux pages `/login` et `/register`.
      * **Éditeur :** Peut lire, créer et modifier les héros.
      * **Admin :** Accès total, y compris la suppression des héros et la consultation des logs.
  * **CRUD Complet :** Gestion totale des super-héros (Créer, Lire, Mettre à jour, Supprimer).
  * **Gestion d'Images :** Upload de nouvelles images (avec aperçu) via **Multer** lors de la création ou de la modification.
  * **Recherche & Filtre :** Le Dashboard se met à jour dynamiquement grâce à une barre de recherche (par nom/alias) et un filtre par univers (Marvel, DC, Autre).
  * **Journalisation (Bonus) :** Toutes les actions de création, modification et suppression sont enregistrées dans une collection `logs` dédiée, consultable par l'admin.

-----

## Stack Technique

L'application est divisée en trois couches principales :

| Couche | Technologie | Rôle |
| :--- | :--- | :--- |
| **Frontend** | React + TypeScript + Vite | Interface utilisateur (SPA) |
| | Axios | Appels à l'API REST |
| | Formik & Yup | Gestion et validation des formulaires |
| | React Router | Navigation |
| **Backend** | Node.js + Express + TypeScript | API RESTful |
| | Mongoose | Connexion et modélisation des données MongoDB |
| | JWT (JSON Web Token) | Authentification et sécurisation des routes |
| | Bcrypt.js | Hachage sécurisé des mots de passe |
| | Multer | Gestion des uploads d'images |
| **Base de Données** | MongoDB Atlas | Stockage des héros, utilisateurs et logs |

-----

## 📂 Structure du Projet

Le projet est un monorepo contenant le backend et le frontend.

### `backend/`

  * `src/index.ts`: Point d'entrée du serveur Express.
  * `src/config/db.ts`: Configuration de la connexion Mongoose.
  * `src/models/`: Contient les schémas Mongoose (`Hero.ts`, `User.ts`, `Log.ts`).
  * `src/controllers/`: Contient la logique métier (`authController.ts`, `heroController.ts`, `logController.ts`).
  * `src/routes/`: Définit les endpoints de l'API (`authRoutes.ts`, `heroRoutes.ts`, `logRoutes.ts`).
  * `src/middleware/`: Contient les middlewares (`authMiddleware.ts`, `roleMiddleware.ts`, `uploadMiddleware.ts`).
  * `src/utils/seedDatabase.ts`: Script d'importation et de transformation des données JSON initiales.
  * `uploads/`: Dossier de stockage des images uploadées (contient aussi les images initiales).
  * `SuperHerosComplet.json`: Fichier de données source.

### `frontend/`

  * `src/main.tsx`: Point d'entrée de React (avec `AuthProvider`).
  * `src/App.tsx`: Contient le routeur principal (`react-router-dom`) et les `ProtectedRoute`.
  * `src/api/`: Contient les appels Axios (`authApi.ts`, `heroApi.ts`, `adminApi.ts`).
  * `src/components/`: Contient les composants réutilisables (`HeroCard.tsx`, `HeroForm.tsx`, `Navbar.tsx`, etc.).
  * `src/pages/`: Contient les vues principales de l'application (`LoginPage.tsx`, `Dashboard.tsx`, `HeroDetails.tsx`, `AdminPage.tsx`, etc.).
  * `src/context/AuthContext.tsx`: Contexte React pour la gestion de l'état d'authentification global.
  * `src/types/Hero.ts`: Interface TypeScript partageant la structure des données.

-----

## Auteur

  * Gosselet Julien
