import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

async function runLab1() {
  try {
    // Récupération de la clé API
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey)
      throw new Error("GOOGLE_API_KEY manquante dans le fichier .env");

    console.log("Initialisation de Gemini...");
    const genAI = new GoogleGenerativeAI(apiKey);

    // Utilisation du modèle Gemini 1.5 Flash (rapide et efficace)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt =
      "Explique-moi le rôle d'un ingénieur logiciel en une phrase simple et inspirante.";
    console.log(`\nPrompt: "${prompt}"`);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log(`\nRéponse:\n${text}`);
  } catch (error) {
    console.error("Erreur dans le Lab 1:", error);
  }
}

runLab1();
