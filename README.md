# SustainTable

## À propos du projet

SustainTable est une plateforme web innovante dédiée à la lutte contre le gaspillage alimentaire dans les campus universitaires. Notre solution connecte les cantines universitaires avec les étudiants, permettant la vente d'invendus à prix réduits tout en respectant les restrictions alimentaires.

## Technologies utilisées

- React 18
- TypeScript
- Vite
- TailwindCSS
- Lucide Icons
- React Router DOM

## Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Git

## Installation

1. Clonez le dépôt :
```bash
git clone https://github.com/nguekeuarthur/SustainTable.git
cd sustaintable
```

2. Installez les dépendances :
```bash
npm install
# ou
yarn install
```

3. Lancez le serveur de développement :
```bash
npm run dev
# ou
yarn dev
```

4. Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur

## Structure du projet

```
project/
├── src/
│   ├── components/
│   │   ├── Auth/          # Composants d'authentification
│   │   ├── Common/        # Composants réutilisables
│   │   ├── Consumer/      # Interface consommateur
│   │   ├── Home/          # Page d'accueil
│   │   ├── Layout/        # Structure de l'application
│   │   ├── Merchant/      # Interface commerçant
│   │   └── Pages/         # Pages principales
│   ├── context/          # Contextes React
│   ├── styles/           # Fichiers CSS
│   └── types/           # Types TypeScript
├── public/
│   └── images/          # Images statiques
└── images/             # Images du projet
```

## Fonctionnalités principales

- Authentification des utilisateurs (étudiants et commerçants)
- Affichage en temps réel des offres disponibles
- Système de panier d'achat
- Interface dédiée pour les commerçants
- Gestion des restrictions alimentaires
- Design responsive et moderne

## Scripts disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Compile le projet pour la production
- `npm run lint` : Vérifie le code avec ESLint
- `npm run preview` : Prévisualise la version de production

## Contact

Email : contact@sustaintable.fr