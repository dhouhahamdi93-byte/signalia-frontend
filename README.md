# SignalIA — Frontend

Interface web de modération pour le projet SignalIA.
Elle permet aux administrateurs et modérateurs de se connecter et de traiter les signalements.
Ce frontend consomme l’API SignalIA existante.

## Stack

- Angular
- TypeScript

## Prérequis

- Node.js et npm installés
- Le backend SignalIA doit être démarré et accessible sur `http://localhost:3000`

## Installation

```bash
npm install
ng serve
```

Puis ouvrir l’application sur `http://localhost:4200`.

## Fonctionnalités

- Connexion avec authentification JWT
- Intercepteur HTTP (ajout du token Bearer et gestion des erreurs 401)
- Guard de routes (protection des pages réservées aux utilisateurs connectés)
- Liste des signalements
- Page de détail d’un signalement
- Décision sur un signalement (accepter ou rejeter) avec justification obligatoire
- Tableau de bord : cartes de statistiques, répartition par motif et temps moyen de traitement

## Captures d’écran

![Connexion](docs/login.png)

![Liste des signalements](docs/liste.png)

![Détail d’un signalement](docs/detail.png)

![Tableau de bord](docs/dashboard.png)

## Backend

API backend du projet : [signalia-backend](https://github.com/dhouhahamdi93-byte/signalia-backend)

## Feuille de route

- [Prévu] Analyse IA assistée avec décision humaine
