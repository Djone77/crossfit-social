🏋️‍♂️ WOD Connect – Mini Réseau Social CrossFit
📖 Description
WOD Connect est une application web de type mini réseau social dédiée aux passionnés de CrossFit. Elle permet aux utilisateurs de :

Créer un compte et se connecter

Publier des posts (texte + image optionnelle)

Liker et commenter les publications

Consulter leur profil et leurs propres posts

Ce projet a été réalisé dans le cadre de la préparation au Titre Professionnel DWWM.

🛠️ Technologies utilisées
Frontend : React, React Router, React-Bootstrap, Axios

Backend : Node.js, Express, JWT, bcrypt, mysql2

Base de données : MySQL

Outils : Vite, Nodemon, dotenv

📂 Structure du projet
Code
crossfit-social/
├─ backend/        # API Node.js + Express
│  ├─ src/
│  │  ├─ config/   # Configuration BDD
│  │  ├─ routes/   # Routes API (auth, posts, likes, comments)
│  │  ├─ middleware/ # Middleware d’authentification
│  │  └─ server.js
│  └─ .env
└─ frontend/       # Application React
   ├─ src/
   │  ├─ pages/    # Pages principales (Login, Feed, Profil, etc.)
   │  ├─ context/  # AuthContext
   │  ├─ api/      # Client Axios
   │  └─ App.jsx
   └─ .env
⚙️ Installation et lancement
1. Cloner le projet
bash
git clone https://github.com/tonpseudo/crossfit-social.git
cd crossfit-social
2. Installer et configurer le backend
bash
cd backend
npm install
Créer un fichier .env :

Code
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ton_mot_de_passe
DB_NAME=crossfit_social
JWT_SECRET=secret_jwt
Lancer le serveur :

bash
npm run dev
👉 L’API sera disponible sur http://localhost:4000

3. Installer et lancer le frontend
bash
cd ../frontend
npm install
npm run dev
👉 L’application sera disponible sur http://localhost:5173

🗄️ Base de données
Exécuter le script SQL fourni (schema.sql) pour créer les tables :

users

posts

comments

likes

🔒 Sécurité
Hashage des mots de passe avec bcrypt

Authentification par JWT

Middleware de protection des routes sensibles

Validation des entrées pour éviter les injections SQL/XSS

🚀 Améliorations possibles
Système de followers (abonnements entre utilisateurs)

Upload d’images (au lieu d’URL)

Version mobile responsive

Déploiement en ligne (Vercel + Render + PlanetScale)