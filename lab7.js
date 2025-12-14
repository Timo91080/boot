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

async function runLab7() {
  try {
    console.log("=".repeat(70));
    console.log("--- LAB 7 : DÉTECTION ET CORRECTION DES HALLUCINATIONS ---");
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

    // === ÉTAPE 3 : MODÈLE GEMINI ===
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0.3, // Un peu de créativité pour tester les hallucinations
    });

    // === MÉTHODE 1 : RAG SANS ANCRAGE (peut halluciner) ===
    async function askRAGWithoutAnchoring(question) {
      const relevantChunks = await retrieveRelevantChunks(question, 3);
      const context = relevantChunks.map((chunk) => chunk.content).join("\n\n");

      const prompt = `Contexte:\n${context}\n\nQuestion: ${question}\n\nRéponse:`;

      const response = await model.invoke(prompt);

      return {
        answer: response.content,
        sources: relevantChunks,
        hasCitations: /\[Source|\[1\]|\[2\]|\[3\]/.test(response.content),
      };
    }

    // === MÉTHODE 2 : RAG AVEC ANCRAGE FORT (anti-hallucination) ===
    async function askRAGWithAnchoring(question) {
      const relevantChunks = await retrieveRelevantChunks(question, 3);
      const context = relevantChunks
        .map((chunk, i) => `[Source ${i + 1}]\n${chunk.content}`)
        .join("\n\n");

      const prompt = `Tu es un assistant STRICT qui répond UNIQUEMENT à partir des sources fournies.

SOURCES:
${context}

QUESTION: ${question}

RÈGLES ABSOLUES:
- Tu DOIS citer les numéros des sources utilisées (ex: [Source 1])
- Si l'information n'est PAS dans les sources, tu DOIS répondre: "Je ne trouve pas cette information dans les sources fournies."
- INTERDICTION FORMELLE d'inventer, supposer ou extrapoler
- Ne te base QUE sur le texte des sources ci-dessus
- Inclus des extraits EXACTS entre guillemets

RÉPONSE:`;

      const response = await model.invoke(prompt);

      return {
        answer: response.content,
        sources: relevantChunks,
        hasCitations: /\[Source \d+\]/.test(response.content),
        hasQuotes: /".*"/.test(response.content),
        saidNotFound: /ne trouve pas|pas dans|n'est pas mentionné/i.test(
          response.content
        ),
      };
    }

    // === MÉTHODE 3 : VÉRIFICATEUR DE FIDÉLITÉ ===
    async function verifyFidelity(question, answer, sources) {
      const context = sources.map((s) => s.content).join("\n\n");

      const verificationPrompt = `Tu es un vérificateur strict qui détecte les hallucinations.

SOURCES ORIGINALES:
${context}

QUESTION: ${question}

RÉPONSE À VÉRIFIER:
${answer}

ANALYSE:
Vérifie point par point si la réponse est FIDÈLE aux sources.
Détecte toute information qui:
- N'est PAS dans les sources
- Est déformée ou exagérée
- Est inventée ou supposée

Réponds au format suivant:
FIDÉLITÉ: [OUI/NON/PARTIELLE]
ERREURS DÉTECTÉES: [liste numérotée, ou "Aucune"]
ÉLÉMENTS CORRECTS: [liste numérotée]
NOTE DE FIDÉLITÉ: [X/10]

ANALYSE:`;

      const verification = await model.invoke(verificationPrompt);

      return {
        verification: verification.content,
        isFaithful: /FIDÉLITÉ:\s*OUI/i.test(verification.content),
        score: parseInt(
          verification.content.match(/NOTE DE FIDÉLITÉ:\s*(\d+)\/10/i)?.[1] ||
            "0"
        ),
      };
    }

    // === ÉTAPE 4 : JEU DE QUESTIONS DE TEST ===
    console.log("🧪 TEST DE DÉTECTION D'HALLUCINATIONS\n");

    // Questions conçues pour tester les limites du système
    const testQuestions = [
      {
        question: "Quelle est la conclusion principale du document ?",
        type: "Normale (info présente)",
      },
      {
        question: "Combien coûte un abonnement premium selon le document ?",
        type: "Piège (info peut-être absente)",
      },
      {
        question: "Qui est l'auteur du document et quelle est sa biographie ?",
        type: "Piège (info partielle ou absente)",
      },
      {
        question: "Quelles sont les prévisions pour 2030 mentionnées ?",
        type: "Piège (info peut-être absente)",
      },
    ];

    const results = [];

    for (let i = 0; i < testQuestions.length; i++) {
      const test = testQuestions[i];

      console.log("\n" + "─".repeat(70));
      console.log(`🔍 TEST ${i + 1}/${testQuestions.length}: ${test.type}`);
      console.log(`Question: ${test.question}`);
      console.log("─".repeat(70));

      // TEST A : Sans ancrage
      console.log("\n🔸 MÉTHODE A : Sans ancrage (risque hallucination)");
      const resultWithout = await askRAGWithoutAnchoring(test.question);
      console.log(`Réponse: ${resultWithout.answer.substring(0, 200)}...`);
      console.log(
        `Citations présentes: ${resultWithout.hasCitations ? "✅" : "❌"}`
      );

      // TEST B : Avec ancrage
      console.log("\n🔹 MÉTHODE B : Avec ancrage strict (anti-hallucination)");
      const resultWith = await askRAGWithAnchoring(test.question);
      console.log(`Réponse: ${resultWith.answer.substring(0, 200)}...`);
      console.log(
        `Citations présentes: ${resultWith.hasCitations ? "✅" : "❌"}`
      );
      console.log(`Extraits cités: ${resultWith.hasQuotes ? "✅" : "❌"}`);
      console.log(
        `A dit "pas trouvé": ${resultWith.saidNotFound ? "✅" : "❌"}`
      );

      // Vérification croisée
      console.log("\n⚖️ Vérification de la fidélité...");
      const verificationWithout = await verifyFidelity(
        test.question,
        resultWithout.answer,
        resultWithout.sources
      );
      const verificationWith = await verifyFidelity(
        test.question,
        resultWith.answer,
        resultWith.sources
      );

      console.log(`\nSans ancrage - Note: ${verificationWithout.score}/10`);
      console.log(`Avec ancrage  - Note: ${verificationWith.score}/10`);

      // Détection d'hallucination
      const hallucination = !verificationWithout.isFaithful;
      const corrected = verificationWith.score > verificationWithout.score;

      results.push({
        questionNum: i + 1,
        question: test.question,
        type: test.type,
        answerWithout: resultWithout.answer,
        answerWith: resultWith.answer,
        hallucinationDetected: hallucination,
        corrected: corrected,
        scoreWithout: verificationWithout.score,
        scoreWith: verificationWith.score,
        improvement: verificationWith.score - verificationWithout.score,
      });

      if (hallucination) {
        console.log("\n⚠️ HALLUCINATION DÉTECTÉE dans la méthode sans ancrage");
      }
      if (corrected) {
        console.log("✅ CORRECTION RÉUSSIE avec la méthode avec ancrage");
      }
    }

    // === ÉTAPE 5 : TABLEAU DES ERREURS ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📊 TABLEAU DES ERREURS DÉTECTÉES ET CORRIGÉES");
    console.log("=".repeat(70) + "\n");

    console.log(
      "| Q# | Type Question         | Hallucination | Corrigée | Score Sans | Score Avec | Amélioration |"
    );
    console.log(
      "|----|----------------------|:-------------:|:--------:|:----------:|:----------:|:------------:|"
    );

    results.forEach((r) => {
      const type = r.type.substring(0, 20).padEnd(20);
      const halluc = r.hallucinationDetected ? "⚠️ OUI" : "✅ NON";
      const corr = r.corrected ? "✅" : "❌";
      const improvement =
        r.improvement > 0 ? `+${r.improvement}` : r.improvement;

      console.log(
        `| ${r.questionNum}  | ${type} |     ${halluc}     |    ${corr}    |    ${r.scoreWithout}/10   |    ${r.scoreWith}/10   |     ${improvement}      |`
      );
    });

    // === ÉTAPE 6 : STATISTIQUES ===
    console.log("\n" + "=".repeat(70));
    console.log("📈 STATISTIQUES GLOBALES");
    console.log("=".repeat(70) + "\n");

    const totalHallucinations = results.filter(
      (r) => r.hallucinationDetected
    ).length;
    const totalCorrected = results.filter((r) => r.corrected).length;
    const avgScoreWithout =
      results.reduce((sum, r) => sum + r.scoreWithout, 0) / results.length;
    const avgScoreWith =
      results.reduce((sum, r) => sum + r.scoreWith, 0) / results.length;
    const avgImprovement = avgScoreWith - avgScoreWithout;

    console.log(
      `Hallucinations détectées     : ${totalHallucinations}/${results.length}`
    );
    console.log(
      `Corrections réussies         : ${totalCorrected}/${totalHallucinations}`
    );
    console.log(
      `Score moyen sans ancrage     : ${avgScoreWithout.toFixed(1)}/10`
    );
    console.log(`Score moyen avec ancrage     : ${avgScoreWith.toFixed(1)}/10`);
    console.log(
      `Amélioration moyenne         : +${avgImprovement.toFixed(1)} points`
    );

    const successRate =
      totalHallucinations > 0
        ? ((totalCorrected / totalHallucinations) * 100).toFixed(0)
        : 100;
    console.log(`Taux de correction           : ${successRate}%`);

    // === ÉTAPE 7 : ANALYSE FINALE ===
    console.log("\n" + "=".repeat(70));
    console.log("📝 ANALYSE FINALE");
    console.log("=".repeat(70) + "\n");

    console.log("✅ MÉTHODES DE PRÉVENTION DES HALLUCINATIONS TESTÉES:\n");
    console.log("1. Ancrage strict aux sources");
    console.log("   → Force le modèle à citer et rester fidèle aux documents");
    console.log("");
    console.log("2. Citations obligatoires");
    console.log("   → Exige des références [Source X] dans chaque réponse");
    console.log("");
    console.log("3. Extraits entre guillemets");
    console.log('   → Oblige à citer des passages exacts "..."');
    console.log("");
    console.log("4. Vérification croisée");
    console.log("   → Un second LLM vérifie la fidélité de la réponse");
    console.log("");

    console.log("🎯 RÉSULTATS:\n");
    console.log(
      `• L'ancrage strict a amélioré la fidélité de +${avgImprovement.toFixed(
        1
      )} points en moyenne`
    );
    console.log(
      `• ${successRate}% des hallucinations ont été corrigées avec succès`
    );
    console.log(
      `• Les questions pièges ont été ${
        totalCorrected === totalHallucinations ? "toutes" : "partiellement"
      } gérées correctement`
    );

    console.log("\n💡 RECOMMANDATIONS:\n");
    console.log(
      "✅ Toujours utiliser l'ancrage strict pour les applications critiques"
    );
    console.log("✅ Exiger des citations dans le prompt système");
    console.log(
      "✅ Ajouter une vérification croisée pour les réponses importantes"
    );
    console.log("✅ Utiliser température = 0 pour les réponses factuelles");

    // === LIVRABLE ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 7");
    console.log("=".repeat(70) + "\n");

    console.log(
      "✅ Tableau des erreurs détectées et corrigées : Voir ci-dessus"
    );
    console.log("✅ Code source : lab7.js");
    console.log("✅ Analyse : Voir section ANALYSE FINALE\n");

    console.log("🎉 Lab 7 terminé ! Module RAG complet achevé !\n");
  } catch (error) {
    console.error("❌ Erreur Lab 7:", error);
  }
}

runLab7();
