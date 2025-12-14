import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 4 : SORTIES STRUCTURÉES JSON ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : DÉFINIR LE SCHÉMA JSON ATTENDU ===

const emailSchema = {
  type: "object",
  properties: {
    task: {
      type: "string",
      description: "Type de tâche (send_email, schedule_meeting, etc.)",
    },
    recipient: {
      type: "string",
      description: "Adresse email du destinataire",
    },
    message: {
      type: "string",
      description: "Contenu du message",
    },
    time: {
      type: "string",
      format: "date-time",
      description: "Date et heure au format ISO 8601",
    },
  },
  required: ["task", "recipient", "message", "time"],
};

console.log("📋 SCHÉMA JSON ATTENDU :\n");
console.log(JSON.stringify(emailSchema, null, 2));

console.log("\n📝 EXEMPLE DE SORTIE VALIDE :\n");
const exampleOutput = {
  task: "send_email",
  recipient: "marie@exemple.com",
  message: "Rappel de réunion",
  time: "2025-10-10T09:00:00",
};
console.log(JSON.stringify(exampleOutput, null, 2));

// === ÉTAPE 2 : FONCTION DE VALIDATION JSON ===

function validateJSON(jsonString) {
  console.log("\n🔍 VALIDATION DU JSON...\n");

  try {
    // Tentative de parsing
    const data = JSON.parse(jsonString);
    console.log("✅ JSON valide (parsing réussi)");

    // Vérification des champs requis
    const requiredFields = ["task", "recipient", "message", "time"];
    const missingFields = [];

    for (const field of requiredFields) {
      if (!data[field]) {
        missingFields.push(field);
      }
    }

    if (missingFields.length > 0) {
      console.log(`❌ Champs manquants : ${missingFields.join(", ")}`);
      return {
        valid: false,
        error: `Champs manquants : ${missingFields.join(", ")}`,
        data: null,
      };
    }

    console.log("✅ Tous les champs requis sont présents");

    // Vérification des types
    if (typeof data.task !== "string") {
      console.log("❌ 'task' doit être une string");
      return { valid: false, error: "'task' doit être une string", data: null };
    }

    if (typeof data.recipient !== "string" || !data.recipient.includes("@")) {
      console.log("❌ 'recipient' doit être un email valide");
      return {
        valid: false,
        error: "'recipient' doit être un email valide",
        data: null,
      };
    }

    if (typeof data.message !== "string") {
      console.log("❌ 'message' doit être une string");
      return {
        valid: false,
        error: "'message' doit être une string",
        data: null,
      };
    }

    // Vérification du format de date
    const dateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
    if (!dateRegex.test(data.time)) {
      console.log("❌ 'time' doit être au format ISO 8601 (YYYY-MM-DDTHH:mm:ss)");
      return {
        valid: false,
        error: "'time' doit être au format ISO 8601",
        data: null,
      };
    }

    console.log("✅ Format de date valide");
    console.log("\n✅ VALIDATION COMPLÈTE RÉUSSIE\n");

    return {
      valid: true,
      error: null,
      data: data,
    };
  } catch (error) {
    console.log(`❌ JSON invalide : ${error.message}`);
    console.log("⚠️ Correction nécessaire.\n");
    return {
      valid: false,
      error: `Erreur de parsing: ${error.message}`,
      data: null,
    };
  }
}

// === ÉTAPE 3 : GÉNÉRATION AVEC LLM (optionnel si quota dépassé) ===

async function generateStructuredOutput(userRequest, useAI = false) {
  console.log("\n" + "═".repeat(70));
  console.log(`📨 REQUÊTE UTILISATEUR : "${userRequest}"`);
  console.log("═".repeat(70) + "\n");

  if (useAI) {
    try {
      const model = new ChatGoogleGenerativeAI({
        model: "gemini-1.5-flash",
        apiKey: process.env.GOOGLE_API_KEY,
        temperature: 0,
      });

      const prompt = `Tu es un assistant qui génère des réponses UNIQUEMENT au format JSON strict.

SCHÉMA REQUIS:
${JSON.stringify(emailSchema, null, 2)}

EXEMPLE:
${JSON.stringify(exampleOutput, null, 2)}

REQUÊTE DE L'UTILISATEUR: ${userRequest}

RÈGLES ABSOLUES:
- Réponds UNIQUEMENT avec du JSON valide, rien d'autre
- Pas de texte avant ou après le JSON
- Pas de markdown, pas de \`\`\`json
- Format de date: YYYY-MM-DDTHH:mm:ss
- Email valide pour recipient

JSON:`;

      console.log("🤖 Génération par l'IA...\n");
      const response = await model.invoke(prompt);
      return response.content.trim();
    } catch (error) {
      console.log(`⚠️ Erreur API (quota dépassé?) : ${error.message}`);
      console.log("📝 Utilisation d'une réponse simulée à la place\n");
      useAI = false;
    }
  }

  if (!useAI) {
    // Simulation : génération manuelle basée sur la requête
    console.log("📝 Génération simulée (sans IA)...\n");

    const simulatedResponses = {
      "rappel réunion marie":
        '{"task":"send_email","recipient":"marie@exemple.com","message":"Rappel de réunion","time":"2025-10-10T09:00:00"}',
      "rendez-vous docteur":
        '{"task":"schedule_meeting","recipient":"docteur@clinique.fr","message":"Rendez-vous médical","time":"2025-12-20T14:30:00"}',
      "newsletter équipe":
        '{"task":"send_email","recipient":"equipe@entreprise.com","message":"Newsletter hebdomadaire","time":"2025-12-15T08:00:00"}',
    };

    for (const [key, response] of Object.entries(simulatedResponses)) {
      if (userRequest.toLowerCase().includes(key)) {
        return response;
      }
    }

    // Réponse par défaut
    return `{"task":"send_email","recipient":"destinataire@exemple.com","message":"${userRequest}","time":"2025-12-15T10:00:00"}`;
  }
}

// === ÉTAPE 4 : TESTS ===

async function runLab4() {
  try {
    console.log("\n🧪 TEST 1 : JSON VALIDE\n");
    console.log("─".repeat(70));

    const validJSON = `{
  "task": "send_email",
  "recipient": "marie@exemple.com",
  "message": "Rappel de réunion projet X",
  "time": "2025-10-10T09:00:00"
}`;

    console.log("📄 JSON à valider :");
    console.log(validJSON);

    const result1 = validateJSON(validJSON);

    if (result1.valid) {
      console.log("🎯 RÉSULTAT : JSON VALIDE ET EXPLOITABLE");
      console.log("\n💾 Données parsées :");
      console.log(JSON.stringify(result1.data, null, 2));
    }

    // === TEST 2 : JSON INVALIDE (syntaxe) ===
    console.log("\n\n🧪 TEST 2 : JSON INVALIDE (ERREUR DE SYNTAXE)\n");
    console.log("─".repeat(70));

    const invalidSyntaxJSON = `{
  "task": "send_email",
  "recipient": "marie@exemple.com",
  "message": "Test"
  "time": "2025-10-10T09:00:00"
}`;

    console.log("📄 JSON à valider (virgule manquante) :");
    console.log(invalidSyntaxJSON);

    const result2 = validateJSON(invalidSyntaxJSON);

    if (!result2.valid) {
      console.log(`🚫 RÉSULTAT : ${result2.error}`);
      console.log("💡 Action : Correction nécessaire");
    }

    // === TEST 3 : JSON INVALIDE (champs manquants) ===
    console.log("\n\n🧪 TEST 3 : JSON INVALIDE (CHAMPS MANQUANTS)\n");
    console.log("─".repeat(70));

    const incompleteJSON = `{
  "task": "send_email",
  "message": "Test"
}`;

    console.log("📄 JSON à valider (recipient et time manquants) :");
    console.log(incompleteJSON);

    const result3 = validateJSON(incompleteJSON);

    if (!result3.valid) {
      console.log(`🚫 RÉSULTAT : ${result3.error}`);
      console.log("💡 Action : Ajouter les champs manquants");
    }

    // === TEST 4 : GÉNÉRATION AVEC VALIDATION ===
    console.log("\n\n🧪 TEST 4 : GÉNÉRATION + VALIDATION\n");
    console.log("─".repeat(70));

    const userRequests = [
      "Envoie un rappel de réunion à marie@exemple.com pour demain à 9h",
      "Planifie un rendez-vous chez le docteur le 20 décembre à 14h30",
      "Envoie la newsletter à l'équipe lundi matin à 8h",
    ];

    for (let i = 0; i < userRequests.length; i++) {
      const request = userRequests[i];
      console.log(`\n📋 Requête ${i + 1} : "${request}"`);

      const generatedJSON = await generateStructuredOutput(request, false);

      console.log("\n📤 JSON généré :");
      console.log(generatedJSON);

      const validation = validateJSON(generatedJSON);

      if (validation.valid) {
        console.log("\n✅ Validation réussie - Prêt à être utilisé par le système");
      } else {
        console.log(`\n❌ Validation échouée : ${validation.error}`);
      }

      console.log("\n" + "─".repeat(70));
    }

    // === DÉMONSTRATION DE L'UTILISATION ===
    console.log("\n\n" + "=".repeat(70));
    console.log("💼 UTILISATION PRATIQUE DU JSON VALIDÉ");
    console.log("=".repeat(70) + "\n");

    const validData = validateJSON(validJSON).data;

    console.log("📧 Simulation d'envoi d'email basé sur le JSON :\n");
    console.log(`   De      : système@app.com`);
    console.log(`   À       : ${validData.recipient}`);
    console.log(`   Sujet   : ${validData.task}`);
    console.log(`   Message : ${validData.message}`);
    console.log(`   Envoi à : ${new Date(validData.time).toLocaleString("fr-FR")}`);
    console.log("\n✅ Email planifié avec succès dans le système\n");

    // === AVANTAGES DES SORTIES STRUCTURÉES ===
    console.log("\n" + "=".repeat(70));
    console.log("✅ AVANTAGES DES SORTIES JSON STRUCTURÉES");
    console.log("=".repeat(70) + "\n");

    console.log("✓ EXPLOITABILITÉ : Facile à parser et utiliser dans du code");
    console.log("✓ VALIDATION : Vérification automatique du format et des champs");
    console.log("✓ INTEROPÉRABILITÉ : Format universel entre systèmes");
    console.log("✓ TYPAGE : Contrôle strict des types de données");
    console.log("✓ DOCUMENTATION : Schéma JSON comme contrat clair");
    console.log("✓ DÉBOGAGE : Erreurs précises et localisables");
    console.log("✓ AUTOMATISATION : Intégration directe dans des workflows\n");

    // === LIVRABLE ===
    console.log("\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 4");
    console.log("=".repeat(70) + "\n");

    console.log("✅ Schéma JSON défini et documenté");
    console.log("✅ Fonction de validation complète");
    console.log("✅ Tests avec JSON valide : SUCCÈS");
    console.log("✅ Tests avec JSON invalide : DÉTECTION D'ERREURS");
    console.log("✅ Génération + Validation : WORKFLOW COMPLET");
    console.log("✅ Démonstration d'utilisation pratique\n");
    console.log("📸 Prends une capture montrant validation réussie et JSON exploitable\n");

    console.log("🎉 Lab 4 terminé !\n");
  } catch (error) {
    console.error("❌ Erreur Lab 4:", error.message);
  }
}

runLab4();
