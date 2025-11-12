# SuperHeroManager

> Projet full-stack MERN (MongoDB, Express, React, Node.js) réalisé dans le cadre du module de Technologie du Web. L'application permet de gérer une base de données de super-héros, avec authentification JWT, gestion des rôles, et upload de fichiers.

Ce projet met en œuvre une application web complète, incluant un frontend React, une API REST backend, et une base de données MongoDB, pour gérer une collection de super-héros importée d'un fichier JSON.

## Aperçu

(*Note :*\* Vous devrez créer un dossier `screenshots` à la racine de votre projet et y placer vos captures d'écran pour que ces liens fonctionnent.)\*

| Page de Connexion | Dashboard (Admin) | Page de Détail |
| :---: | :---: | :---: |
|  |  |  |
| Formulaire d'Ajout | Page des Logs (Admin) |
|  |  |

-----

## Fonctionnalités

  * **Authentification :** Système complet d'inscription et de connexion avec **JSON Web Tokens (JWT)**.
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

## Installation et Lancement

Ce projet est structuré comme un monorepo avec un dossier `/backend` et un dossier `/frontend`.

### 1\. Prérequis

  * Node.js (v18+)
  * Un compte MongoDB Atlas

### 2\. Configuration du Backend

1.  **Cloner le projet :**

    ```bash
    git clone [VOTRE_LIEN_GITHUB_ICI]
    cd superhero-manager
    ```

2.  **Installer les dépendances backend :**

    ```bash
    cd backend
    npm install
    ```

3.  **Créer le fichier `.env` :**
    Créez un fichier `.env` à la racine de `/backend` et remplissez-le :

    ```ini
    PORT=5000
    JWT_SECRET=votreclefsecreteettreslongue
    MONGO_URI=[VOTRE_CHAINE_DE_CONNEXION_MONGODB_ATLAS]
    ```

    *(N'oubliez pas d'ajouter le nom de votre base de données (ex: `/superheroes`) à votre URI MongoDB et d'autoriser votre IP sur Atlas \!)*

4.  **Importer les données initiales :**
    Placez le fichier `SuperHerosComplet.json` et le dossier `uploads/` (contenant les images) à la racine de `/backend`.
    Exécutez le script d'importation (seeder) :

    ```bash
    npm run data:import
    ```

5.  **Lancer le serveur backend :**

    ```bash
    npm run dev
    ```

    Le serveur tourne sur `http://localhost:5000`.

### 3\. Configuration du Frontend

1.  **Ouvrir un second terminal.**

2.  **Installer les dépendances frontend :**

    ```bash
    cd frontend
    npm install
    ```

3.  **Lancer le serveur frontend :**

    ```bash
    npm run dev
    ```

    L'application est disponible sur `http://localhost:5173`.

### 4\. Comptes par Défaut

  * **Admin :** `admin` / `password123` (Doit être créé manuellement dans la collection `users` d'Atlas).
  * **Éditeur :** Créez un nouveau compte via la page `/register` de l'application.

-----

## Auteur

  * [VOTRE NOM] - ([VOTRE EMAIL])
