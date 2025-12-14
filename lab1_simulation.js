import "dotenv/config"; // Charge les variables d'environnement
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

// --- VÉRIFICATION DE LA CLÉ API GEMINI ---
console.log("🔍 VÉRIFICATION CLÉ API GEMINI :");
const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  console.error(
    "❌ ERREUR : La variable GOOGLE_API_KEY est vide ou introuvable !"
  );
  process.exit(1);
} else {
  // On affiche juste les 3 premiers caractères pour vérifier sans tout révéler
  console.log("✅ Clé trouvée : " + apiKey.substring(0, 3) + "...");
}

async function runLab1() {
  console.log("🤖 Initialisation du modèle Gemini...");

  // Initialisation du modèle Gemini
  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: apiKey,
    temperature: 0,
  });

  const question =
    "Quelle est la durée de validité du token sur l'API Omega-Payment ?";
  const context = `Documentation Omega-Payment v3.2 : 
    Pour authentifier une transaction, vous devez utiliser le header X-Omega-Auth. 
    Le token expire après 45 secondes par mesure de sécurité.`;

  // 1. SANS RAG
  console.log("\n--- TENTATIVE 1 : SANS CONTEXTE ---");
  const response1 = await model.invoke(question);
  console.log("Question :", question);
  console.log("Réponse AI :", response1.content);

  // 2. AVEC RAG (Manuel)
  console.log("\n--- TENTATIVE 2 : AVEC CONTEXTE (RAG) ---");
  const promptWithContext = `Basé uniquement sur le contexte suivant : "${context}", réponds à la question : "${question}"`;

  const response2 = await model.invoke(promptWithContext);
  console.log("Réponse AI :", response2.content);
}

runLab1();