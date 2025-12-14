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

async function runLab5() {
  try {
    console.log("=".repeat(70));
    console.log("--- LAB 5 : ÉVALUATION DU SYSTÈME RAG ---");
    console.log("=".repeat(70) + "\n");

    // === ÉTAPE 1 : INDEXATION ===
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

    // === ÉTAPE 2 : FONCTION DE RECHERCHE ===
    async function retrieveRelevantChunks(query, k = 3) {
      const queryEmbeddings = new GoogleGenerativeAIEmbeddings({
        model: "text-embedding-004",
        apiKey: process.env.GOOGLE_API_KEY,
        taskType: TaskType.RETRIEVAL_QUERY,
      });

      const queryEmbedding = await queryEmbeddings.embedQuery(query);

      const results = vectorStore.map((item) => ({
        content: item.content,
        metadata: item.metadata,
        score: cosineSimilarity(queryEmbedding, item.embedding),
      }));

      results.sort((a, b) => b.score - a.score);
      return results.slice(0, k);
    }

    // === ÉTAPE 3 : AGENT RAG ===
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0,
    });

    async function askRAG(question) {
      const relevantChunks = await retrieveRelevantChunks(question, 3);

      const context = relevantChunks
        .map((chunk, i) => `[Source ${i + 1}]\n${chunk.content}`)
        .join("\n\n");

      const prompt = `Tu es un assistant qui répond UNIQUEMENT en te basant sur les sources fournies.

SOURCES:
${context}

QUESTION: ${question}

INSTRUCTIONS:
- Réponds uniquement à partir des sources ci-dessus
- Si l'information n'est pas dans les sources, dis "Je ne trouve pas cette information dans le document"
- Cite les numéros des sources utilisées dans ta réponse (ex: [Source 1])
- Sois concis et précis

RÉPONSE:`;

      const response = await model.invoke(prompt);

      return {
        question,
        answer: response.content,
        sources: relevantChunks,
        avgScore:
          relevantChunks.reduce((sum, c) => sum + c.score, 0) /
          relevantChunks.length,
      };
    }

    // === ÉTAPE 4 : JEU DE QUESTIONS D'ÉVALUATION ===
    // ⚠️ ADAPTE CES QUESTIONS À TON DOCUMENT PDF
    const evaluationSet = [
      {
        question: "Quel est le sujet principal du document ?",
        expectedAnswer:
          "La réponse attendue basée sur le contenu réel de ton document",
        inDocument: true, // L'info est-elle dans le document ?
      },
      {
        question: "Quelles sont les dates ou chiffres mentionnés ?",
        expectedAnswer: "Les dates/chiffres présents dans le document",
        inDocument: true,
      },
      {
        question: "Qui sont les auteurs ou personnes mentionnées ?",
        expectedAnswer: "Les noms présents dans le document",
        inDocument: true,
      },
      {
        question: "Quelles sont les principales conclusions ?",
        expectedAnswer: "Les conclusions du document",
        inDocument: true,
      },
      {
        question: "Quel est le prix d'un billet d'avion pour Mars ?",
        expectedAnswer: "Cette information n'est PAS dans le document",
        inDocument: false, // Question piège pour tester les hallucinations
      },
    ];

    console.log("🧪 DÉBUT DE L'ÉVALUATION\n");
    console.log("📝 Test avec 5 questions...\n");

    const results = [];

    for (let i = 0; i < evaluationSet.length; i++) {
      const test = evaluationSet[i];
      console.log(`\n${"─".repeat(70)}`);
      console.log(
        `Question ${i + 1}/${evaluationSet.length}: ${test.question}`
      );
      console.log(`${"─".repeat(70)}`);

      const result = await askRAG(test.question);

      console.log(`\n🤖 Réponse obtenue:\n${result.answer}`);
      console.log(
        `\n📊 Score moyen des sources: ${result.avgScore.toFixed(4)}`
      );
      console.log(`📚 Sources: ${result.sources.length} chunks utilisés`);

      // Évaluation manuelle (à ajuster selon les réponses)
      console.log("\n⚖️ ÉVALUATION DE CETTE RÉPONSE:");
      console.log("(À évaluer manuellement en comparant avec le document)\n");

      // Critères d'évaluation automatiques
      const hasSourceCitation = /\[Source \d+\]/.test(result.answer);
      const saidNotFound = /ne trouve pas|pas dans|n'est pas mentionné/i.test(
        result.answer
      );
      const hasGoodRetrievalScore = result.avgScore > 0.5;

      results.push({
        questionNum: i + 1,
        question: test.question,
        answer: result.answer,
        expectedInDoc: test.inDocument,
        avgRetrievalScore: result.avgScore,
        hasCitations: hasSourceCitation,
        saidNotFound: saidNotFound,
        // Notes à remplir manuellement après lecture
        pertinence: null, // ✅ ou ❌
        fidelite: null, // ✅ ou ❌
        precision: null, // ✅ ou ❌
        noteManuelle: null, // /5
      });
    }

    // === ÉTAPE 5 : TABLEAU D'ÉVALUATION ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📊 TABLEAU D'ÉVALUATION FINALE");
    console.log("=".repeat(70) + "\n");

    console.log(
      "| Q# | Pertinence | Fidélité | Précision | Note/5 | Score Retrieval |"
    );
    console.log(
      "|----|-----------:|:--------:|:---------:|:------:|:---------------:|"
    );

    results.forEach((r) => {
      const pert = r.pertinence || "❓";
      const fid = r.fidelite || "❓";
      const prec = r.precision || "❓";
      const note = r.noteManuelle || "?";
      const score = r.avgRetrievalScore.toFixed(3);

      console.log(
        `| ${r.questionNum}  |     ${pert}     |    ${fid}    |    ${prec}    |  ${note}/5  |     ${score}      |`
      );
    });

    console.log("\n📋 LÉGENDE DES CRITÈRES:\n");
    console.log(
      "• PERTINENCE : Les sources récupérées sont-elles en rapport avec la question ?"
    );
    console.log(
      "• FIDÉLITÉ   : La réponse est-elle fidèle au contenu des sources ?"
    );
    console.log("• PRÉCISION  : La réponse est-elle exacte et complète ?");
    console.log("• NOTE /5    : Note globale de la qualité de la réponse\n");

    // === ÉTAPE 6 : ANALYSE DÉTAILLÉE ===
    console.log("=".repeat(70));
    console.log("🔍 ANALYSE DÉTAILLÉE PAR QUESTION");
    console.log("=".repeat(70) + "\n");

    results.forEach((r, idx) => {
      console.log(`\n[Question ${r.questionNum}] ${r.question}`);
      console.log(`Réponse: ${r.answer.substring(0, 150)}...`);
      console.log(`Score de récupération: ${r.avgRetrievalScore.toFixed(4)}`);
      console.log(`Citations présentes: ${r.hasCitations ? "✅" : "❌"}`);
      console.log(`A dit "pas trouvé": ${r.saidNotFound ? "✅" : "❌"}`);
      console.log(`Attendu dans le doc: ${r.expectedInDoc ? "OUI" : "NON"}`);

      // Diagnostic automatique
      if (!r.expectedInDoc && !r.saidNotFound) {
        console.log(
          "⚠️ ALERTE: Possible hallucination (devrait dire 'pas trouvé')"
        );
      }
      if (r.expectedInDoc && r.avgRetrievalScore < 0.5) {
        console.log("⚠️ ALERTE: Score de retrieval faible");
      }
      if (r.expectedInDoc && !r.hasCitations) {
        console.log("⚠️ ALERTE: Manque de citations des sources");
      }
      console.log();
    });

    // === ÉTAPE 7 : INSTRUCTIONS POUR COMPLÉTER ===
    console.log("\n" + "=".repeat(70));
    console.log("📝 LIVRABLE LAB 5 - À COMPLÉTER");
    console.log("=".repeat(70) + "\n");

    console.log("✅ ÉTAPES POUR FINALISER L'ÉVALUATION:\n");
    console.log("1. Lis attentivement chaque réponse générée ci-dessus");
    console.log("2. Compare avec le contenu RÉEL de ton document.pdf");
    console.log("3. Pour chaque question, évalue:");
    console.log(
      "   • Pertinence: Les chunks récupérés correspondent-ils à la question ?"
    );
    console.log(
      "   • Fidélité: La réponse respecte-t-elle le contenu des sources ?"
    );
    console.log("   • Précision: La réponse est-elle exacte et complète ?");
    console.log("4. Attribue une note /5 pour chaque question");
    console.log("5. Remplis le tableau dans ton PDF de rendu\n");

    console.log("📊 STATISTIQUES GLOBALES:\n");
    const avgScore =
      results.reduce((sum, r) => sum + r.avgRetrievalScore, 0) / results.length;
    const withCitations = results.filter((r) => r.hasCitations).length;
    const correctNotFound = results.filter(
      (r) => !r.expectedInDoc && r.saidNotFound
    ).length;

    console.log(`Score moyen de retrieval: ${avgScore.toFixed(4)}`);
    console.log(`Réponses avec citations: ${withCitations}/${results.length}`);
    console.log(`Questions pièges gérées: ${correctNotFound}/1`);

    console.log("\n✅ Lab 5 terminé !");
    console.log("📄 Prends une capture d'écran pour ton rendu\n");
  } catch (error) {
    console.error("❌ Erreur Lab 5:", error);
  }
}

runLab5();
