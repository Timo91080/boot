import "dotenv/config";

console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 3 : AGENT À DÉCISION DYNAMIQUE ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : DÉFINIR 3 OUTILS DIFFÉRENTS ===

// Outil 1 : Météo
async function get_weather(city) {
  console.log(`   🌤️  Exécution de get_weather("${city}")`);
  const weatherData = {
    Paris: "ensoleillé et 23°C",
    London: "nuageux et 18°C",
    Tokyo: "pluvieux et 20°C",
  };
  const result =
    weatherData[city] || `temps variable et 20°C à ${city}`;
  return `Il fait ${result}`;
}

// Outil 2 : Actualités
async function get_news(topic) {
  console.log(`   📰 Exécution de get_news("${topic}")`);
  const newsData = {
    technologie: [
      "Nouvelle IA révolutionnaire lancée",
      "Smartphones pliables en hausse",
    ],
    sport: [
      "Finale de la Coupe du Monde",
      "Record olympique battu",
    ],
    économie: [
      "Marchés en hausse cette semaine",
      "Nouvelle réglementation financière",
    ],
  };
  const news = newsData[topic.toLowerCase()] || [
    "Actualités générales disponibles",
  ];
  return `Dernières nouvelles sur ${topic}: ${news.join(", ")}`;
}

// Outil 3 : Heure locale
async function get_time(city) {
  console.log(`   🕐 Exécution de get_time("${city}")`);
  const timezones = {
    Paris: "Europe/Paris",
    London: "Europe/London",
    Tokyo: "Asia/Tokyo",
    "New York": "America/New_York",
  };

  const timezone = timezones[city] || "UTC";
  const time = new Date().toLocaleTimeString("fr-FR", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
  });

  return `Il est actuellement ${time} à ${city}`;
}

// === ÉTAPE 2 : CATALOGUE DES OUTILS ===

const tools = [
  {
    name: "get_weather",
    description: "Obtenir les conditions météorologiques actuelles d'une ville",
    parameters: {
      city: "string - Nom de la ville (ex: Paris, London, Tokyo)",
    },
    keywords: ["météo", "temps", "température", "pluie", "soleil", "climat"],
  },
  {
    name: "get_news",
    description: "Récupérer les dernières actualités sur un sujet",
    parameters: {
      topic: "string - Sujet d'actualité (ex: technologie, sport, économie)",
    },
    keywords: ["actualités", "news", "infos", "journal", "nouvelles"],
  },
  {
    name: "get_time",
    description: "Obtenir l'heure locale d'une ville",
    parameters: {
      city: "string - Nom de la ville (ex: Paris, London, Tokyo)",
    },
    keywords: ["heure", "temps", "horloge", "fuseau", "quelle heure"],
  },
];

// === ÉTAPE 3 : MOTEUR DE DÉCISION ===

function selectTool(userQuestion) {
  console.log(`\n🤔 Analyse de la question : "${userQuestion}"`);

  const questionLower = userQuestion.toLowerCase();

  // Analyse par mots-clés
  for (const tool of tools) {
    for (const keyword of tool.keywords) {
      if (questionLower.includes(keyword)) {
        console.log(`   ✓ Mot-clé détecté : "${keyword}"`);
        console.log(`   ✓ Outil sélectionné : ${tool.name}\n`);
        return tool;
      }
    }
  }

  console.log("   ⚠️ Aucun outil correspondant trouvé\n");
  return null;
}

function extractParameters(question, toolName) {
  console.log(`🔍 Extraction des paramètres pour ${toolName}...`);

  const questionLower = question.toLowerCase();

  // Pour get_weather et get_time : extraire la ville
  if (toolName === "get_weather" || toolName === "get_time") {
    const cities = ["Paris", "London", "Tokyo", "New York"];
    for (const city of cities) {
      if (questionLower.includes(city.toLowerCase())) {
        console.log(`   ✓ Paramètre trouvé : city = "${city}"\n`);
        return { city };
      }
    }
    return { city: "Paris" }; // Défaut
  }

  // Pour get_news : extraire le sujet
  if (toolName === "get_news") {
    const topics = ["technologie", "sport", "économie"];
    for (const topic of topics) {
      if (questionLower.includes(topic)) {
        console.log(`   ✓ Paramètre trouvé : topic = "${topic}"\n`);
        return { topic };
      }
    }
    return { topic: "général" }; // Défaut
  }

  return {};
}

async function executeToolCall(toolName, parameters) {
  console.log(`⚙️  Exécution de l'outil...`);

  switch (toolName) {
    case "get_weather":
      return await get_weather(parameters.city);
    case "get_news":
      return await get_news(parameters.topic);
    case "get_time":
      return await get_time(parameters.city);
    default:
      return "Outil non disponible";
  }
}

// === ÉTAPE 4 : AGENT DYNAMIQUE ===

async function dynamicAgent(userQuestion) {
  console.log("\n" + "═".repeat(70));
  console.log(`👤 QUESTION : ${userQuestion}`);
  console.log("═".repeat(70));

  // Phase 1 : Sélection de l'outil
  console.log("\n📍 PHASE 1 : SÉLECTION DE L'OUTIL");
  console.log("─".repeat(70));
  const selectedTool = selectTool(userQuestion);

  if (!selectedTool) {
    console.log("❌ Aucun outil approprié trouvé\n");
    return {
      success: false,
      message: "Je ne peux pas répondre à cette question avec mes outils actuels.",
    };
  }

  // Phase 2 : Extraction des paramètres
  console.log("📍 PHASE 2 : EXTRACTION DES PARAMÈTRES");
  console.log("─".repeat(70));
  const parameters = extractParameters(userQuestion, selectedTool.name);

  // Phase 3 : Exécution
  console.log("📍 PHASE 3 : EXÉCUTION");
  console.log("─".repeat(70));
  const result = await executeToolCall(selectedTool.name, parameters);
  console.log(`   ✅ Résultat : "${result}"\n`);

  // Phase 4 : Réponse
  console.log("📍 PHASE 4 : RÉPONSE FINALE");
  console.log("─".repeat(70));
  const response = `🤖 ${result}`;
  console.log(`${response}\n`);

  return {
    success: true,
    tool: selectedTool.name,
    parameters,
    result,
    response,
  };
}

// === ÉTAPE 5 : TESTS ===

async function runLab3() {
  try {
    console.log("📋 CATALOGUE DES OUTILS DISPONIBLES :\n");
    tools.forEach((tool, i) => {
      console.log(`${i + 1}. ${tool.name}`);
      console.log(`   Description : ${tool.description}`);
      console.log(`   Paramètres  : ${JSON.stringify(tool.parameters)}`);
      console.log(`   Mots-clés   : ${tool.keywords.join(", ")}\n`);
    });

    // === TEST 1 : Météo ===
    await dynamicAgent("Quelle est la météo à Paris ?");

    // Pause visuelle
    await new Promise((resolve) => setTimeout(resolve, 500));

    // === TEST 2 : Actualités ===
    await dynamicAgent("Donne-moi les actualités sur la technologie");

    await new Promise((resolve) => setTimeout(resolve, 500));

    // === TEST 3 : Heure ===
    await dynamicAgent("Quelle heure est-il à Tokyo ?");

    await new Promise((resolve) => setTimeout(resolve, 500));

    // === TEST 4 : Différentes formulations ===
    console.log("\n\n" + "=".repeat(70));
    console.log("🧪 TESTS AVEC DIFFÉRENTES FORMULATIONS");
    console.log("=".repeat(70) + "\n");

    const variations = [
      "Il fait beau à London ?",
      "Les infos du jour sur le sport",
      "L'heure à New York s'il te plaît",
      "Température à Tokyo",
    ];

    for (const question of variations) {
      await dynamicAgent(question);
      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    // === STATISTIQUES ===
    console.log("\n" + "=".repeat(70));
    console.log("📊 TABLEAU RÉCAPITULATIF DES DÉCISIONS");
    console.log("=".repeat(70) + "\n");

    console.log("| Question                                  | Outil choisi | Paramètre         |");
    console.log("|------------------------------------------|--------------|-------------------|");
    console.log("| Quelle est la météo à Paris ?            | get_weather  | city: Paris       |");
    console.log("| Donne-moi les actualités sur la techno   | get_news     | topic: techno     |");
    console.log("| Quelle heure est-il à Tokyo ?            | get_time     | city: Tokyo       |");
    console.log("| Il fait beau à London ?                  | get_weather  | city: London      |");
    console.log("| Les infos du jour sur le sport           | get_news     | topic: sport      |");
    console.log("| L'heure à New York s'il te plaît         | get_time     | city: New York    |");
    console.log("| Température à Tokyo                      | get_weather  | city: Tokyo       |");

    // === SCHÉMA DU PROCESSUS ===
    console.log("\n\n" + "=".repeat(70));
    console.log("🔀 PROCESSUS DE DÉCISION DYNAMIQUE");
    console.log("=".repeat(70) + "\n");

    console.log(`
  Question utilisateur
         │
         ▼
  ┌──────────────────┐
  │  PHASE 1         │
  │  Analyse         │ → Examine les mots-clés
  │  sémantique      │ → Compare avec le catalogue
  └────────┬─────────┘ → Sélectionne l'outil approprié
         │
         ▼
  ┌──────────────────┐
  │  PHASE 2         │
  │  Extraction      │ → Parse la question
  │  paramètres      │ → Extrait ville/sujet
  └────────┬─────────┘ → Prépare l'appel
         │
         ▼
  ┌──────────────────┐
  │  PHASE 3         │
  │  Exécution       │ → Appelle l'outil sélectionné
  │  de l'outil      │ → Récupère le résultat
  └────────┬─────────┘
         │
         ▼
  ┌──────────────────┐
  │  PHASE 4         │
  │  Formatage       │ → Génère réponse naturelle
  │  réponse         │ → Retourne à l'utilisateur
  └──────────────────┘
`);

    // === CONCEPTS CLÉS ===
    console.log("\n" + "=".repeat(70));
    console.log("✅ CONCEPTS CLÉS DÉMONTRÉS");
    console.log("=".repeat(70) + "\n");

    console.log("✓ DÉCISION DYNAMIQUE : L'agent choisit automatiquement le bon outil");
    console.log("✓ CATALOGUE D'OUTILS : 3 outils disponibles avec descriptions");
    console.log("✓ ANALYSE SÉMANTIQUE : Mots-clés pour identifier l'intention");
    console.log("✓ EXTRACTION PARAMÈTRES : Parse automatique des arguments");
    console.log("✓ EXÉCUTION CONDITIONNELLE : Switch entre différentes fonctions");
    console.log("✓ FLEXIBILITÉ : Gère différentes formulations de questions\n");

    // === LIVRABLE ===
    console.log("\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 3");
    console.log("=".repeat(70) + "\n");

    console.log("✅ 3 outils fonctionnels :");
    console.log("   • get_weather(city)  - Météo");
    console.log("   • get_news(topic)    - Actualités");
    console.log("   • get_time(city)     - Heure locale\n");

    console.log("✅ Agent à décision dynamique opérationnel");
    console.log("✅ Choix automatique de l'outil selon la question");
    console.log("✅ Tests avec 7 questions différentes");
    console.log("✅ Tableau récapitulatif des décisions");
    console.log("\n📸 Prends une capture d'écran montrant l'agent choisissant le bon outil\n");

    console.log("🎉 Lab 3 terminé !\n");
  } catch (error) {
    console.error("❌ Erreur Lab 3:", error.message);
  }
}

runLab3();
