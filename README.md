# BetPlus Field - Starter Kit (PWA)

## 1. Introduction

**BetPlus Field** est une application web progressive (PWA) conçue pour le cabinet d'ingénierie géotechnique **BETPLUS S.A.S** (Dakar, Sénégal). Elle vise à moderniser la collecte, la gestion et le rapportage des données de terrain (géotechnique, hydrogéologie).

Ce starter kit représente le prototype frontend de l'application, développé avec React, TypeScript et Tailwind CSS. Il est conçu pour être **mobile-first** et intègre une logique de fonctionnement **offline-first** simulée via `localStorage`.

## 2. Stack Technique (Frontend)

- **Framework**: [React](https://reactjs.org/) 18+
- **Langage**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (via CDN)
- **Icônes**: [Lucide React](https://lucide.dev/)
- **Stockage local**: `localStorage` (simulation pour IndexedDB/SQLite)
- **Client API IA**: `@google/genai` pour l'intégration avec Gemini

## 3. Déploiement et Utilisation du MVP

Ce projet est un prototype frontend et ne nécessite pas de backend pour fonctionner. Il peut être servi par n'importe quel serveur de fichiers statiques.

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari).
- (Optionnel) Un environnement Node.js pour le développement local.

### Lancement

1.  Assurez-vous que tous les fichiers du projet sont présents dans la même structure de dossiers.
2.  Servez les fichiers statiques. Une méthode simple est d'utiliser un serveur live, ou avec Python :
    ```bash
    python -m http.server
    ```
3.  Ouvrez votre navigateur et allez sur `http://localhost:8000`.

### Variables d'Environnement

Pour activer les fonctionnalités d'Intelligence Artificielle (génération de descriptions lithologiques), une clé API Google Gemini est nécessaire.

Le code (`services/geminiService.ts`) est configuré pour lire `process.env.API_KEY`. Dans un contexte de développement avec un bundler (comme Vite ou Create React App), vous créeriez un fichier `.env` à la racine :

```
# .env (Exemple avec Vite)
VITE_API_KEY=VOTRE_CLE_API_GEMINI_ICI
```
Pour ce starter kit sans build step, vous devrez manuellement remplacer `process.env.API_KEY` par votre clé dans `services/geminiService.ts` pour que la fonctionnalité soit active.

## 4. Modèle de Données (Exemples)

Les types de données principaux sont définis dans `types.ts`. Voici un aperçu des structures clés :

**Projet (`Project`)**:
```typescript
{
    id: 'proj_001',
    nom: 'Contournement Autoroutier Dakar',
    client: 'AGEROUTE Sénégal',
    adresse: 'Diamniadio, Sénégal',
    chef_projet_id: 'user_01',
    date_debut: '2023-10-15',
    date_fin: '2024-06-30'
}
```

**Forage (`Forage`)**:
```typescript
{
    id: 'forage_101',
    projet_id: 'proj_001',
    code_forage: 'SC-01',
    coord_lat: 14.7171,
    coord_lon: -17.4674,
    elevation: 25,
    date_forage: '2023-11-05',
    operateur: 'Moussa Diop',
    methode: 'Carottage',
    profondeur_total: 30.5,
    status: 'Validé'
}
```
D'autres modèles incluent `IntervalleLitho`, `Echantillon`, et `User`.

## 5. Endpoints API Importants (Spécification Future)

Ce prototype fonctionne sans backend. Cependant, il est conçu pour interagir avec une future API REST. Le point d'entrée principal pour la synchronisation offline serait :

**`POST /api/sync`**

Cet endpoint recevrait un tableau d'opérations en attente depuis la file de synchronisation du client (`syncQueue`).

**Payload attendu :**
```json
[
  {
    "id": "local_forage_1678886400000",
    "type": "ADD_FORAGE",
    "payload": {
      "projet_id": "proj_001",
      "code_forage": "SC-04",
      "date_forage": "2024-03-15",
      "operateur": "A. Ndiaye",
      "methode": "Tarière",
      "profondeur_total": 12,
      "status": "En cours"
    },
    "timestamp": 1678886400000
  },
  {
    "type": "ADD_INTERVALLE",
    "payload": { "...données de l'intervalle..." }
  }
]
```

Le backend devrait traiter ces opérations de manière transactionnelle, résoudre les conflits, et retourner les IDs permanents des nouvelles entités créées.

Autres endpoints RESTful à prévoir :
- `GET /api/projects`
- `GET /api/projects/:id`
- `GET /api/projects/:id/forages`
- `POST /api/forages`
- `PUT /api/forages/:id`

## 6. Jeu de Données d'Exemple

Pour permettre une démonstration et des tests immédiats, l'application est pré-chargée avec des données de maquette.

- **Fichier**: `data/mockData.ts`
- **Contenu**: Projets, forages, intervalles et échantillons d'exemple qui simulent une base de données existante.

Ces données sont chargées dans `localStorage` via le hook `useOfflineStore.ts` au premier lancement de l'application. Vous pouvez modifier ce fichier pour tester différents scénarios.
