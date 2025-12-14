import "dotenv/config";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";

const PDF_PATH = "document.pdf";

async function runLab3() {
  try {
    console.log("--- LAB 3 : Chunking & Indexation ---");

    // 1. Chargement du PDF
    console.log(`Chargement du fichier : ${PDF_PATH}`);
    const loader = new PDFLoader(PDF_PATH);
    const docs = await loader.load();
    console.log(`PDF chargé. Nombre de pages : ${docs.length}`);

    // 2. Découpage (Chunking)
    // On coupe en morceaux de 1000 caractères avec un chevauchement de 200 pour ne pas perdre le contexte aux coupures
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    const splits = await splitter.splitDocuments(docs);
    console.log(`Document découpé en ${splits.length} chunks.`);

    // 3. Indexation vectorielle
    console.log("Génération des embeddings et indexation en mémoire...");
    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: "text-embedding-004",
      apiKey: process.env.GOOGLE_API_KEY,
      taskType: TaskType.RETRIEVAL_DOCUMENT, // Optimisé pour le stockage
    });

    // Stockage simple en mémoire avec les embeddings
    const vectorStore = [];
    for (const split of splits) {
      const embedding = await embeddings.embedQuery(split.pageContent);
      vectorStore.push({
        content: split.pageContent,
        embedding: embedding,
        metadata: split.metadata,
      });
    }

    console.log(
      `✅ Base vectorielle créée en mémoire avec ${vectorStore.length} chunks.`
    );
    console.log("Prêt pour la recherche (Lab 4) !");
  } catch (error) {
    console.error("Erreur Lab 3:", error);
    if (error.code === "ENOENT")
      console.error(
        "⚠️ As-tu bien mis un fichier 'document.pdf' à la racine ?"
      );
  }
}

runLab3();
