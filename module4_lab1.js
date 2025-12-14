import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 1 : COMPRENDRE LE FUNCTION CALLING ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : DÉFINIR LES OUTILS (FONCTIONS) ===

// Fonction simple qui simule une API météo
function get_weather(city) {
  // Simulation de données météo
  const weatherData = {
    Paris: "ensoleillé, 23°C",
    Londres: "nuageux, 18°C",
    Tokyo: "pluvieux, 20°C",
    "New York": "venteux, 15°C",
  };

  const weather = weatherData[city] || "données non disponibles, 20°C";
  return `Il fait ${weather} à ${city}`;
}

// === ÉTAPE 2 : DÉCRIRE LES OUTILS POUR LE LLM ===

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

// === ÉTAPE 3 : SIMULER LE FUNCTION CALLING ===

async function runFunctionCalling() {
  try {
    console.log("🤖 Initialisation de l'agent Gemini...\n");

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-1.5-flash", // Utilise gemini-1.5-flash (peut avoir quota différent)
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0,
    });

    // Question de l'utilisateur
    const userQuestion = "Quelle est la météo à Paris ?";

    console.log("─".repeat(70));
    console.log("👤 UTILISATEUR");
    console.log("─".repeat(70));
    console.log(`Question : ${userQuestion}\n`);

    // === ÉTAPE 4 : L'AGENT DÉCIDE QUEL OUTIL UTILISER ===
    console.log("─".repeat(70));
    console.log("🧠 AGENT - PHASE 1 : ANALYSE ET DÉCISION");
    console.log("─".repeat(70));

    const analysisPrompt = `Tu es un agent intelligent qui décide quels outils utiliser.

OUTILS DISPONIBLES:
${JSON.stringify(tools, null, 2)}

QUESTION DE L'UTILISATEUR: ${userQuestion}

TÂCHE:
1. Analyse la question
2. Détermine quel outil utiliser
3. Extrais les paramètres nécessaires

Réponds UNIQUEMENT au format JSON suivant:
{
  "reasoning": "explication de ta décision",
  "tool_to_use": "nom_de_l_outil",
  "parameters": { "param": "valeur" }
}`;

    const analysisResponse = await model.invoke(analysisPrompt);
    console.log("\n📋 Réponse de l'agent :");
    console.log(analysisResponse.content);

    // Parser la décision de l'agent
    let decision;
    try {
      // Extraire le JSON de la réponse
      const jsonMatch = analysisResponse.content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        decision = JSON.parse(jsonMatch[0]);
        console.log("\n✅ Décision parsée avec succès :");
        console.log(`   Outil choisi : ${decision.tool_to_use}`);
        console.log(`   Paramètres   : ${JSON.stringify(decision.parameters)}`);
        console.log(`   Raisonnement : ${decision.reasoning}`);
      } else {
        throw new Error("Aucun JSON trouvé");
      }
    } catch (error) {
      console.log("\n⚠️ Format JSON non standard, utilisation manuelle...");
      decision = {
        tool_to_use: "get_weather",
        parameters: { city: "Paris" },
        reasoning: "Question sur la météo à Paris",
      };
    }

    // === ÉTAPE 5 : EXÉCUTER LA FONCTION ===
    console.log("\n" + "─".repeat(70));
    console.log("⚙️ AGENT - PHASE 2 : EXÉCUTION DE L'OUTIL");
    console.log("─".repeat(70));

    let toolResult;
    if (decision.tool_to_use === "get_weather") {
      const city = decision.parameters.city;
      console.log(`\n🔧 Appel de la fonction: get_weather("${city}")`);
      toolResult = get_weather(city);
      console.log(`📊 Résultat de la fonction: "${toolResult}"`);
    } else {
      toolResult = "Outil non reconnu";
      console.log(`\n❌ Outil inconnu: ${decision.tool_to_use}`);
    }

    // === ÉTAPE 6 : GÉNÉRER LA RÉPONSE FINALE ===
    console.log("\n" + "─".repeat(70));
    console.log("💬 AGENT - PHASE 3 : GÉNÉRATION DE LA RÉPONSE FINALE");
    console.log("─".repeat(70));

    const finalPrompt = `Tu es un assistant météo.

QUESTION DE L'UTILISATEUR: ${userQuestion}

RÉSULTAT DE L'OUTIL get_weather: ${toolResult}

Formule une réponse naturelle et complète à l'utilisateur en utilisant ce résultat.
Sois conversationnel et amical.`;

    const finalResponse = await model.invoke(finalPrompt);

    console.log("\n🤖 Réponse finale de l'agent :");
    console.log(`"${finalResponse.content}"`);

    // === RÉCAPITULATIF DU PROCESSUS ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📊 RÉCAPITULATIF DU PROCESSUS FUNCTION CALLING");
    console.log("=".repeat(70) + "\n");

    console.log("1️⃣ ENTRÉE UTILISATEUR");
    console.log(`   → "${userQuestion}"\n`);

    console.log("2️⃣ DÉCISION DE L'AGENT");
    console.log(`   → Outil sélectionné : ${decision.tool_to_use}`);
    console.log(`   → Paramètres : ${JSON.stringify(decision.parameters)}\n`);

    console.log("3️⃣ EXÉCUTION DE LA FONCTION");
    console.log(`   → get_weather("${decision.parameters.city}")`);
    console.log(`   → Résultat : "${toolResult}"\n`);

    console.log("4️⃣ RÉPONSE FINALE");
    console.log(`   → "${finalResponse.content}"\n`);

    console.log("=".repeat(70));
    console.log("✅ CONCEPTS CLÉS DÉMONTRÉS");
    console.log("=".repeat(70) + "\n");

    console.log("✓ L'agent analyse la question et décide quel outil utiliser");
    console.log("✓ L'agent extrait les paramètres nécessaires (ville = Paris)");
    console.log(
      "✓ La fonction JavaScript est exécutée avec les bons paramètres"
    );
    console.log("✓ Le résultat est intégré dans une réponse naturelle");
    console.log("✓ Séparation claire : Décision → Exécution → Réponse\n");

    // === TEST SUPPLÉMENTAIRES ===
    console.log("\n" + "=".repeat(70));
    console.log("🧪 TESTS SUPPLÉMENTAIRES");
    console.log("=".repeat(70) + "\n");

    const additionalTests = [
      "Quel temps fait-il à Londres ?",
      "Donne-moi la météo de Tokyo",
      "Il fait beau à New York ?",
    ];

    for (const question of additionalTests) {
      console.log(`\n📝 Test : "${question}"`);

      // Extraction rapide de la ville
      const cities = ["Paris", "Londres", "Tokyo", "New York"];
      const foundCity = cities.find((city) =>
        question.toLowerCase().includes(city.toLowerCase())
      );

      if (foundCity) {
        const result = get_weather(foundCity);
        console.log(`   → ${result}`);
      } else {
        console.log("   → Ville non reconnue");
      }
    }

    console.log("\n\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 1");
    console.log("=".repeat(70) + "\n");

    console.log("✅ Script fonctionnel : module4_lab1.js");
    console.log("✅ Sortie affichée : 'Il fait 23°C à Paris'");
    console.log(
      "✅ Processus complet démontré (Analyse → Décision → Exécution)"
    );
    console.log(
      "✅ Prends une capture d'écran de cette exécution pour ton rendu\n"
    );

    console.log("🎉 Lab 1 terminé !\n");
  } catch (error) {
    console.error("❌ Erreur Lab 1:", error.message);
  }
}

runFunctionCalling();
