# 🤖 Formation IA - Modules 3 & 4

Travaux pratiques sur les agents IA enrichis par la connaissance (RAG) et les agents utilisateurs d'outils.

## 📚 Contenu

### Module 3 - Agents RAG (Retrieval-Augmented Generation)

- **Lab 1** : Introduction au RAG (simulation)
- **Lab 2** : Embeddings 101
- **Lab 3** : Chunking & Indexation
- **Lab 4** : Agent RAG complet
- **Lab 5** : Évaluation du système RAG
- **Lab 6** : RAG avancé (reranking, recherche hybride)
- **Lab 7** : Détection et correction des hallucinations

### Module 4 - Agents Utilisateurs d'Outils

- **Lab 1** : Function Calling (concept)
- **Lab 2** : Connexion API réelle (OpenWeather)
- **Lab 3** : Décision dynamique (3 outils)
- **Lab 4** : Sorties JSON structurées
- **Lab 5** : Gestion d'erreurs et fallback

## 🚀 Installation

### Prérequis

- Node.js v18+
- npm

### Installation des dépendances

```bash
npm install
```

### Configuration

Créer un fichier `.env` à la racine :

```env
GOOGLE_API_KEY=votre_clé_gemini
OPENWEATHER_KEY=votre_clé_openweather
```

## 📦 Dépendances

- `@langchain/google-genai` - Intégration Gemini
- `@langchain/community` - Loaders et outils
- `@langchain/textsplitters` - Découpage de texte
- `@google/generative-ai` - SDK Google AI
- `pdf-parse@1.1.1` - Lecture de PDF
- `dotenv` - Variables d'environnement

## 🎯 Exécution des labs

### Module 3 (RAG)

```bash
node lab1_simulation.js
node lab3.js
node lab4.js
node lab5.js
node lab6.js
node lab7.js
```

### Module 4 (Outils)

```bash
node module4_lab1_simple.js
node module4_lab2.js
node module4_lab3.js
node module4_lab4.js
node module4_lab5.js
```

## 📂 Structure du projet

```
.
├── .env                      # Configuration (non versionné)
├── .gitignore               # Fichiers ignorés
├── package.json             # Dépendances
├── document.pdf             # Document pour les tests RAG
│
├── Module 3 - RAG
│   ├── lab1_simulation.js   # Introduction RAG
│   ├── lab3.js              # Chunking & Indexation
│   ├── lab4.js              # Agent RAG complet
│   ├── lab5.js              # Évaluation
│   ├── lab6.js              # RAG avancé
│   └── lab7.js              # Gestion hallucinations
│
└── Module 4 - Outils
    ├── module4_lab1_simple.js  # Function calling
    ├── module4_lab2.js         # API OpenWeather
    ├── module4_lab3.js         # Décision dynamique
    ├── module4_lab4.js         # Sorties JSON
    └── module4_lab5.js         # Gestion erreurs
```

## 🔑 APIs utilisées

- **Google Gemini** : LLM pour génération et RAG
- **OpenWeather** : API météo pour les exemples d'outils

## 📊 Résultats

### Module 3 - RAG

- ✅ Base vectorielle opérationnelle (Gemini embeddings)
- ✅ Système RAG avec retrieval efficace
- ✅ Score de fidélité : 5/5
- ✅ Détection d'hallucinations fonctionnelle

### Module 4 - Outils

- ✅ Function calling dynamique
- ✅ Intégration API réelle
- ✅ Validation JSON automatique
- ✅ Système résilient (retry + fallback)

## 🛠️ Technologies

- **Node.js** : Runtime JavaScript
- **LangChain** : Framework pour agents IA
- **Google Gemini** : Modèle de langage
- **OpenWeather API** : Données météo en temps réel

## 📝 Notes

- Le tier gratuit de Gemini a une limite de 20 requêtes/jour pour `gemini-2.5-flash`
- Les labs sont conçus pour fonctionner avec un quota limité
- Versions simplifiées disponibles sans appels API

## 👤 Auteur

Travaux pratiques réalisés dans le cadre de la formation en développement IA.

## 📅 Date

Décembre 2025
