import "dotenv/config";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";

async function runLab2() {
  try {
    console.log("--- LAB 2 : Embeddings & Similarité ---");

    // 1. Initialisation du modèle d'embedding
    // text-embedding-004 est optimisé pour transformer du texte en vecteurs
    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: "text-embedding-004",
      apiKey: process.env.GOOGLE_API_KEY,
      taskType: TaskType.SEMANTIC_SIMILARITY,
    });

    const s1 = "assurance habitation";
    const s2 = "contrat d’assurance maison";
    const s3 = "voiture électrique";

    console.log(`\nPhrases à analyser :\n1. "${s1}"\n2. "${s2}"\n3. "${s3}"`);

    // 2. Génération des vecteurs
    console.log("\nCalcul des embeddings en cours...");
    const [e1, e2, e3] = await embeddings.embedDocuments([s1, s2, s3]);

    console.log(`Dimension du vecteur généré : ${e1.length}`); // Devrait être 768 dimensions

    // 3. Fonction mathématique de similarité (Cosinus)
    // Retourne un score entre -1 (opposé) et 1 (identique)
    function cosineSimilarity(vecA, vecB) {
      const dotProduct = vecA.reduce((acc, val, i) => acc + val * vecB[i], 0);
      const magA = Math.sqrt(vecA.reduce((acc, val) => acc + val * val, 0));
      const magB = Math.sqrt(vecB.reduce((acc, val) => acc + val * val, 0));
      return dotProduct / (magA * magB);
    }

    console.log("\n--- RÉSULTATS DE SIMILARITÉ ---");
    console.log(
      `Similarité (1 vs 2) : ${cosineSimilarity(e1, e2).toFixed(
        4
      )} (Sens proche)`
    );
    console.log(
      `Similarité (1 vs 3) : ${cosineSimilarity(e1, e3).toFixed(
        4
      )} (Sens éloigné)`
    );
  } catch (error) {
    console.error("Erreur Lab 2:", error);
  }
}

runLab2();
