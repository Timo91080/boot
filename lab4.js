import "dotenv/config";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";

const PDF_PATH = "document.pdf";

// Fonction pour calculer la similarité cosinus
function cosineSimilarity(vecA, vecB) {
  const dotProduct = vecA.reduce((acc, val, i) => acc + val * vecB[i], 0);
  const magA = Math.sqrt(vecA.reduce((acc, val) => acc + val * val, 0));
  const magB = Math.sqrt(vecB.reduce((acc, val) => acc + val * val, 0));
  return dotProduct / (magA * magB);
}

async function runLab4() {
  try {
    console.log("--- LAB 4 : Agent RAG Complet ---\n");

    // === ÉTAPE 1 : INDEXATION (comme Lab 3) ===
    console.log("📄 Chargement et indexation du document...");
    const loader = new PDFLoader(PDF_PATH);
    const docs = await loader.load();

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    const splits = await splitter.splitDocuments(docs);

    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: "text-embedding-004",
      apiKey: process.env.GOOGLE_API_KEY,
      taskType: TaskType.RETRIEVAL_DOCUMENT,
    });

    // Création de la base vectorielle en mémoire
    const vectorStore = [];
    for (const split of splits) {
      const embedding = await embeddings.embedQuery(split.pageContent);
      vectorStore.push({
        content: split.pageContent,
        embedding: embedding,
        metadata: split.metadata,
      });
    }

    console.log(`✅ ${vectorStore.length} chunks indexés.\n`);

    // === ÉTAPE 2 : FONCTION DE RECHERCHE (RETRIEVAL) ===
    async function retrieveRelevantChunks(query, k = 3) {
      console.log(`🔍 Recherche pour : "${query}"`);

      // Créer l'embedding de la question
      const queryEmbeddings = new GoogleGenerativeAIEmbeddings({
        model: "text-embedding-004",
        apiKey: process.env.GOOGLE_API_KEY,
        taskType: TaskType.RETRIEVAL_QUERY, // Optimisé pour les requêtes
      });

      const queryEmbedding = await queryEmbeddings.embedQuery(query);

      // Calculer la similarité avec tous les chunks
      const results = vectorStore.map((item) => ({
        content: item.content,
        metadata: item.metadata,
        score: cosineSimilarity(queryEmbedding, item.embedding),
      }));

      // Trier par score décroissant et garder les k meilleurs
      results.sort((a, b) => b.score - a.score);
      return results.slice(0, k);
    }

    // === ÉTAPE 3 : AGENT RAG ===
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0, // Réponses déterministes
    });

    async function askRAG(question) {
      console.log("\n" + "=".repeat(60));
      console.log(`❓ Question : ${question}`);
      console.log("=".repeat(60));

      // Recherche des chunks pertinents
      const relevantChunks = await retrieveRelevantChunks(question, 3);

      console.log("\n📚 Chunks récupérés :");
      relevantChunks.forEach((chunk, i) => {
        console.log(
          `\n[${i + 1}] Score: ${chunk.score.toFixed(4)} | Page: ${
            chunk.metadata.loc?.pageNumber || "?"
          }`
        );
        console.log(`Extrait: ${chunk.content.substring(0, 150)}...`);
      });

      // Construire le contexte
      const context = relevantChunks
        .map((chunk, i) => `[Source ${i + 1}]\n${chunk.content}`)
        .join("\n\n");

      // Prompt RAG
      const prompt = `Tu es un assistant qui répond UNIQUEMENT en te basant sur les sources fournies.

SOURCES:
${context}

QUESTION: ${question}

INSTRUCTIONS:
- Réponds uniquement à partir des sources ci-dessus
- Si l'information n'est pas dans les sources, dis "Je ne trouve pas cette information dans le document"
- Cite les numéros des sources utilisées dans ta réponse (ex: [Source 1])

RÉPONSE:`;

      // Génération de la réponse
      const response = await model.invoke(prompt);

      console.log("\n🤖 Réponse de l'agent RAG :");
      console.log(response.content);
      console.log("\n" + "=".repeat(60) + "\n");

      return {
        question,
        answer: response.content,
        sources: relevantChunks,
      };
    }

    // === ÉTAPE 4 : TESTS ===
    console.log("\n🧪 TEST DU SYSTÈME RAG\n");

    // Pose plusieurs questions sur ton document
    const questions = [
      "Quel est le sujet principal du document ?",
      "Quelles sont les informations clés mentionnées ?",
      "Y a-t-il des dates ou des chiffres importants ?",
    ];

    const results = [];
    for (const q of questions) {
      const result = await askRAG(q);
      results.push(result);
    }

    // === LIVRABLE : Affichage des sources ===
    console.log("\n📊 RÉCAPITULATIF DES SOURCES UTILISÉES\n");
    results.forEach((r, i) => {
      console.log(`Question ${i + 1}: ${r.question}`);
      console.log(
        `Sources utilisées: ${r.sources
          .map((s) => `Page ${s.metadata.loc?.pageNumber || "?"}`)
          .join(", ")}`
      );
      console.log();
    });

    console.log("✅ Lab 4 terminé ! Système RAG opérationnel.\n");
  } catch (error) {
    console.error("❌ Erreur Lab 4:", error);
  }
}

runLab4();
