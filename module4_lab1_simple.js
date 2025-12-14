console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 1 : COMPRENDRE LE FUNCTION CALLING ---");
console.log("--- VERSION SIMPLIFIÉE (SANS APPELS API) ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : DÉFINIR LES OUTILS (FONCTIONS) ===

// Fonction simple qui simule une API météo
function get_weather(city) {
  const weatherData = {
    Paris: "ensoleillé, 23°C",
    Londres: "nuageux, 18°C",
    Tokyo: "pluvieux, 20°C",
    "New York": "venteux, 15°C",
  };

  const weather = weatherData[city] || "données non disponibles, 20°C";
  return `Il fait ${weather} à ${city}`;
}

// === ÉTAPE 2 : DÉCRIRE LES OUTILS ===

const tools = [
  {
    name: "get_weather",
    description:
      "Obtenir les informations météorologiques actuelles pour une ville donnée",
    parameters: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "Le nom de la ville (ex: Paris, Londres, Tokyo)",
        },
      },
      required: ["city"],
    },
  },
];

// === SIMULATION DU PROCESSUS ===

console.log("📋 OUTILS DISPONIBLES:");
console.log(JSON.stringify(tools, null, 2));

console.log("\n" + "─".repeat(70));
console.log("👤 UTILISATEUR");
console.log("─".repeat(70));

const userQuestion = "Quelle est la météo à Paris ?";
console.log(`Question : ${userQuestion}\n`);

// === PHASE 1 : L'AGENT DÉCIDE ===
console.log("─".repeat(70));
console.log("🧠 AGENT - PHASE 1 : ANALYSE ET DÉCISION");
console.log("─".repeat(70));

console.log("\n💭 Raisonnement de l'agent :");
console.log("   • L'utilisateur demande la météo");
console.log("   • La ville mentionnée est 'Paris'");
console.log("   • L'outil approprié est 'get_weather'");
console.log("   • Le paramètre nécessaire est { city: 'Paris' }\n");

const decision = {
  reasoning: "L'utilisateur demande des informations météo pour Paris",
  tool_to_use: "get_weather",
  parameters: { city: "Paris" },
};

console.log("✅ Décision de l'agent :");
console.log(JSON.stringify(decision, null, 2));

// === PHASE 2 : EXÉCUTION ===
console.log("\n" + "─".repeat(70));
console.log("⚙️ AGENT - PHASE 2 : EXÉCUTION DE L'OUTIL");
console.log("─".repeat(70));

const city = decision.parameters.city;
console.log(`\n🔧 Appel de la fonction: get_weather("${city}")`);

const toolResult = get_weather(city);
console.log(`📊 Résultat de la fonction: "${toolResult}"`);

// === PHASE 3 : RÉPONSE FINALE ===
console.log("\n" + "─".repeat(70));
console.log("💬 AGENT - PHASE 3 : GÉNÉRATION DE LA RÉPONSE FINALE");
console.log("─".repeat(70));

const finalResponse = `D'après les informations disponibles, ${toolResult}. Profitez de cette belle journée !`;

console.log(`\n🤖 Réponse finale de l'agent :`);
console.log(`"${finalResponse}"`);

// === RÉCAPITULATIF ===
console.log("\n\n" + "=".repeat(70));
console.log("📊 RÉCAPITULATIF DU PROCESSUS FUNCTION CALLING");
console.log("=".repeat(70) + "\n");

console.log("┌─────────────────────────────────────────────────────────────┐");
console.log("│ 1️⃣ ENTRÉE UTILISATEUR                                      │");
console.log(`│    → "${userQuestion}"                         │`);
console.log("├─────────────────────────────────────────────────────────────┤");
console.log("│ 2️⃣ DÉCISION DE L'AGENT                                     │");
console.log(
  `│    → Outil : ${decision.tool_to_use}                                 │`
);
console.log(`│    → Paramètres : { city: "${city}" }                       │`);
console.log("├─────────────────────────────────────────────────────────────┤");
console.log("│ 3️⃣ EXÉCUTION DE LA FONCTION                                │");
console.log(`│    → get_weather("${city}")                                 │`);
console.log(`│    → Résultat : "${toolResult}"   │`);
console.log("├─────────────────────────────────────────────────────────────┤");
console.log("│ 4️⃣ RÉPONSE FINALE                                          │");
console.log(`│    → "Il fait ensoleillé, 23°C à Paris"                     │`);
console.log("└─────────────────────────────────────────────────────────────┘");

// === TESTS SUPPLÉMENTAIRES ===
console.log("\n" + "=".repeat(70));
console.log("🧪 TESTS SUPPLÉMENTAIRES");
console.log("=".repeat(70) + "\n");

const additionalTests = [
  { question: "Quel temps fait-il à Londres ?", city: "Londres" },
  { question: "Donne-moi la météo de Tokyo", city: "Tokyo" },
  { question: "Il fait beau à New York ?", city: "New York" },
];

additionalTests.forEach((test, i) => {
  console.log(`${i + 1}. Question : "${test.question}"`);
  const result = get_weather(test.city);
  console.log(`   Réponse : ${result}\n`);
});

// === CONCEPTS CLÉS ===
console.log("=".repeat(70));
console.log("✅ CONCEPTS CLÉS DÉMONTRÉS");
console.log("=".repeat(70) + "\n");

console.log("✓ FUNCTION CALLING : L'agent décide quelle fonction appeler");
console.log("✓ PARAMÈTRES : Extraction automatique des paramètres (ville)");
console.log("✓ EXÉCUTION : La fonction JavaScript retourne un résultat");
console.log(
  "✓ INTÉGRATION : Le résultat est intégré dans une réponse naturelle"
);
console.log("✓ SÉPARATION : Décision → Exécution → Réponse\n");

// === SCHÉMA DU PROCESSUS ===
console.log("=".repeat(70));
console.log("📐 SCHÉMA DU PROCESSUS");
console.log("=".repeat(70) + "\n");

console.log(`
  Utilisateur
      │
      ├─ "Quelle est la météo à Paris ?"
      │
      ▼
  ┌─────────────┐
  │    Agent    │  → Analyse la question
  │   (LLM)     │  → Identifie l'outil : get_weather
  └─────┬───────┘  → Extrait paramètres : {city: "Paris"}
        │
        ▼
  ┌─────────────┐
  │  Fonction   │
  │ get_weather │  → Exécute avec city="Paris"
  │   (JS)      │  → Retourne "Il fait 23°C à Paris"
  └─────┬───────┘
        │
        ▼
  ┌─────────────┐
  │    Agent    │  → Formule réponse naturelle
  │   (LLM)     │  → "D'après les infos, il fait 23°C..."
  └─────┬───────┘
        │
        ▼
  Réponse finale
`);

// === LIVRABLE ===
console.log("\n" + "=".repeat(70));
console.log("📦 LIVRABLE LAB 1");
console.log("=".repeat(70) + "\n");

console.log("✅ Script fonctionnel : module4_lab1_simple.js");
console.log("✅ Sortie affichée : 'Il fait ensoleillé, 23°C à Paris'");
console.log("✅ Processus complet : Analyse → Décision → Exécution → Réponse");
console.log("✅ Schéma du processus de Function Calling");
console.log("✅ Tests avec plusieurs villes (Paris, Londres, Tokyo, NY)");
console.log(
  "\n📸 Prends une capture d'écran de cette exécution pour ton rendu\n"
);

console.log("🎉 Lab 1 terminé !\n");
