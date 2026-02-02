/**
 * MODULE 5 - LAB 4: Chaînes de raisonnement (LangChain SequentialChain)
 * 
 * Objectif: Automatiser le pipeline "penser → agir → répondre"
 * Livrable: Code + sortie finale + description des étapes
 */

import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { LLMChain } from 'langchain/chains';
import dotenv from 'dotenv';

dotenv.config();

console.log("\n⛓️  MODULE 5 - LAB 4: LANGCHAIN SEQUENTIAL CHAIN");
console.log("Objectif: Automatiser les workflows avec des chaînes de traitement\n");

/**
 * Configuration du modèle LLM
 */
const llm = new ChatOpenAI({
    modelName: "gpt-4o-mini",
    temperature: 0.7,
    apiKey: process.env.OPENAI_API_KEY
});

/**
 * SCÉNARIO 1: Pipeline Résumé → Traduction
 */
async function scenario1_ResumeEtTraduit() {
    console.log("=".repeat(70));
    console.log("📝 SCÉNARIO 1: Résumer puis Traduire");
    console.log("=".repeat(70));
    
    const texteOriginal = "Les agents IA transforment l'automatisation des entreprises. Grâce à des techniques comme ReAct et le Chain-of-Thought, ces agents peuvent désormais raisonner sur plusieurs étapes, planifier des actions complexes et s'adapter aux résultats observés. Le pattern Planner/Executor permet de séparer la réflexion de l'action, rendant les systèmes plus robustes et maintenables.";
    
    console.log("\n📄 TEXTE ORIGINAL:");
    console.log("-".repeat(70));
    console.log(texteOriginal);
    
    // CHAÎNE 1: Résumé
    console.log("\n🔗 CHAÎNE 1: Créer un résumé");
    console.log("-".repeat(70));
    
    const resumePrompt = new PromptTemplate({
        template: "Résume ce texte en 2-3 phrases courtes :\n\n{texte}\n\nRésumé:",
        inputVariables: ["texte"]
    });
    
    const resumeChain = new LLMChain({
        llm: llm,
        prompt: resumePrompt,
        outputKey: "resume"
    });
    
    const resultResume = await resumeChain.call({ texte: texteOriginal });
    console.log("✅ Résumé créé:");
    console.log(resultResume.resume);
    
    // CHAÎNE 2: Traduction
    console.log("\n🔗 CHAÎNE 2: Traduire en anglais");
    console.log("-".repeat(70));
    
    const traductionPrompt = new PromptTemplate({
        template: "Traduis ce texte en anglais :\n\n{texte}\n\nTraduction:",
        inputVariables: ["texte"]
    });
    
    const traductionChain = new LLMChain({
        llm: llm,
        prompt: traductionPrompt,
        outputKey: "traduction"
    });
    
    const resultTraduction = await traductionChain.call({ texte: resultResume.resume });
    console.log("✅ Traduction anglaise:");
    console.log(resultTraduction.traduction);
    
    console.log("\n📊 RÉSULTAT FINAL:");
    console.log("-".repeat(70));
    console.log("Texte original → Résumé → Traduction");
    console.log("Pipeline en 2 étapes exécuté avec succès!\n");
    
    return {
        original: texteOriginal,
        resume: resultResume.resume,
        traduction: resultTraduction.traduction
    };
}

/**
 * SCÉNARIO 2: Pipeline Analyse → Recommandation → Format
 */
async function scenario2_AnalyseRecommandation() {
    console.log("=".repeat(70));
    console.log("📊 SCÉNARIO 2: Analyse → Recommandation → Formatage");
    console.log("=".repeat(70));
    
    const donneesBrutes = "Ventes Q1: 150K€, Q2: 180K€, Q3: 165K€, Q4: 210K€. Coûts en hausse de 15%. Nouveaux concurrents sur le marché.";
    
    console.log("\n📈 DONNÉES BRUTES:");
    console.log("-".repeat(70));
    console.log(donneesBrutes);
    
    // CHAÎNE 1: Analyse
    console.log("\n🔗 CHAÎNE 1: Analyser les données");
    console.log("-".repeat(70));
    
    const analysePrompt = new PromptTemplate({
        template: "Analyse ces données business et identifie les points clés :\n\n{donnees}\n\nAnalyse:",
        inputVariables: ["donnees"]
    });
    
    const analyseChain = new LLMChain({
        llm: llm,
        prompt: analysePrompt,
        outputKey: "analyse"
    });
    
    const resultAnalyse = await analyseChain.call({ donnees: donneesBrutes });
    console.log("✅ Analyse effectuée:");
    console.log(resultAnalyse.analyse);
    
    // CHAÎNE 2: Recommandations
    console.log("\n🔗 CHAÎNE 2: Générer des recommandations");
    console.log("-".repeat(70));
    
    const recommandationPrompt = new PromptTemplate({
        template: "Basé sur cette analyse, donne 3 recommandations concrètes :\n\n{analyse}\n\nRecommandations:",
        inputVariables: ["analyse"]
    });
    
    const recommandationChain = new LLMChain({
        llm: llm,
        prompt: recommandationPrompt,
        outputKey: "recommandations"
    });
    
    const resultRecommandation = await recommandationChain.call({ analyse: resultAnalyse.analyse });
    console.log("✅ Recommandations générées:");
    console.log(resultRecommandation.recommandations);
    
    // CHAÎNE 3: Formatage exécutif
    console.log("\n🔗 CHAÎNE 3: Formater pour présentation executive");
    console.log("-".repeat(70));
    
    const formatPrompt = new PromptTemplate({
        template: "Formate ces recommandations en bullet points professionnels :\n\n{recommandations}\n\nFormat exécutif:",
        inputVariables: ["recommandations"]
    });
    
    const formatChain = new LLMChain({
        llm: llm,
        prompt: formatPrompt,
        outputKey: "format"
    });
    
    const resultFormat = await formatChain.call({ recommandations: resultRecommandation.recommandations });
    console.log("✅ Document final formaté:");
    console.log(resultFormat.format);
    
    console.log("\n📊 RÉSULTAT FINAL:");
    console.log("-".repeat(70));
    console.log("Données → Analyse → Recommandations → Format Executive");
    console.log("Pipeline en 3 étapes exécuté avec succès!\n");
    
    return {
        donnees: donneesBrutes,
        analyse: resultAnalyse.analyse,
        recommandations: resultRecommandation.recommandations,
        format: resultFormat.format
    };
}

/**
 * SCÉNARIO 3: Pipeline simple de transformation
 */
async function scenario3_TransformationSimple() {
    console.log("=".repeat(70));
    console.log("🔄 SCÉNARIO 3: Extraction → Classification → Synthèse");
    console.log("=".repeat(70));
    
    const email = "Bonjour, je souhaite annuler ma commande #12345 passée hier. Le produit ne correspond pas à mes attentes. Merci de procéder au remboursement rapidement. Cordialement, Jean Dupont";
    
    console.log("\n📧 EMAIL CLIENT:");
    console.log("-".repeat(70));
    console.log(email);
    
    // CHAÎNE 1: Extraction d'informations
    console.log("\n🔗 CHAÎNE 1: Extraire les informations clés");
    console.log("-".repeat(70));
    
    const extractionPrompt = new PromptTemplate({
        template: "Extrais les informations clés de cet email :\n\n{email}\n\nInformations:",
        inputVariables: ["email"]
    });
    
    const extractionChain = new LLMChain({
        llm: llm,
        prompt: extractionPrompt,
        outputKey: "informations"
    });
    
    const resultExtraction = await extractionChain.call({ email: email });
    console.log("✅ Informations extraites:");
    console.log(resultExtraction.informations);
    
    // CHAÎNE 2: Classification
    console.log("\n🔗 CHAÎNE 2: Classifier la demande");
    console.log("-".repeat(70));
    
    const classificationPrompt = new PromptTemplate({
        template: "Classifie ce type de demande (Catégorie: Annulation/Question/Réclamation, Urgence: Haute/Moyenne/Basse) :\n\n{informations}\n\nClassification:",
        inputVariables: ["informations"]
    });
    
    const classificationChain = new LLMChain({
        llm: llm,
        prompt: classificationPrompt,
        outputKey: "classification"
    });
    
    const resultClassification = await classificationChain.call({ informations: resultExtraction.informations });
    console.log("✅ Classification:");
    console.log(resultClassification.classification);
    
    // CHAÎNE 3: Réponse automatique
    console.log("\n🔗 CHAÎNE 3: Générer une réponse appropriée");
    console.log("-".repeat(70));
    
    const reponsePrompt = new PromptTemplate({
        template: "Génère une réponse professionnelle basée sur cette classification :\n\n{classification}\n\nRéponse:",
        inputVariables: ["classification"]
    });
    
    const reponseChain = new LLMChain({
        llm: llm,
        prompt: reponsePrompt,
        outputKey: "reponse"
    });
    
    const resultReponse = await reponseChain.call({ classification: resultClassification.classification });
    console.log("✅ Réponse générée:");
    console.log(resultReponse.reponse);
    
    console.log("\n📊 RÉSULTAT FINAL:");
    console.log("-".repeat(70));
    console.log("Email → Extraction → Classification → Réponse");
    console.log("Pipeline service client automatisé!\n");
    
    return {
        email: email,
        informations: resultExtraction.informations,
        classification: resultClassification.classification,
        reponse: resultReponse.reponse
    };
}

/**
 * Fonction principale
 */
async function main() {
    try {
        console.log("📚 Démonstration de LangChain Sequential Chains\n");
        
        // Scénario 1
        await scenario1_ResumeEtTraduit();
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Scénario 2
        await scenario2_AnalyseRecommandation();
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Scénario 3
        await scenario3_TransformationSimple();
        
        // Analyse finale
        console.log("\n" + "=".repeat(70));
        console.log("📊 ANALYSE DES SEQUENTIAL CHAINS");
        console.log("=".repeat(70));
        
        console.log("\n✅ PRINCIPE:");
        console.log("   Chaque chaîne prend la sortie de la précédente comme entrée");
        console.log("   → Permet de composer des workflows complexes");
        
        console.log("\n🎯 AVANTAGES:");
        console.log("   1. Modularité: Chaque chaîne est indépendante");
        console.log("   2. Réutilisabilité: Les chaînes peuvent être recomposées");
        console.log("   3. Lisibilité: Le flux est clair et explicite");
        console.log("   4. Débogage: Facile d'inspecter chaque étape");
        console.log("   5. Maintenance: Modifier une étape sans toucher aux autres");
        
        console.log("\n💡 COMPARAISON:");
        console.log("   - Chain-of-Thought: Raisonnement interne en une passe");
        console.log("   - ReAct: Boucle pensée-action-observation");
        console.log("   - Planner/Executor: Plan puis exécution");
        console.log("   - Sequential Chain: Transformations en cascade");
        
        console.log("\n🔄 PATTERNS OBSERVÉS:");
        console.log("   • Transformation: texte → résumé → traduction");
        console.log("   • Enrichissement: données → analyse → recommandations → format");
        console.log("   • Automatisation: email → extraction → classification → réponse");
        
        console.log("\n" + "=".repeat(70));
        console.log("✅ LAB 4 TERMINÉ AVEC SUCCÈS");
        console.log("=".repeat(70));
        console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
        console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
        console.log("      - Capturez les 3 scénarios complets");
        console.log("      - Montrez le flux de chaque chaîne");
        console.log("      - Nommez: module5_lab4_resultat.png");
        
        console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
        console.log("      - Choisissez 1 scénario complet (ex: Scénario 2)");
        console.log("      - Montrez le code des prompts");
        console.log("      - Montrez la sortie de chaque chaîne");
        console.log("      - Expliquez le flux de données");
        
        console.log("\n   3️⃣ DESCRIPTION DES ÉTAPES:");
        console.log("      - Scénario 1: Texte → Résumé → Traduction (2 chaînes)");
        console.log("      - Scénario 2: Données → Analyse → Reco → Format (3 chaînes)");
        console.log("      - Scénario 3: Email → Extract → Classif → Réponse (3 chaînes)");
        
        console.log("\n" + "=".repeat(70));
        console.log("🚀 PRÊT POUR LE LAB 5 (DERNIER) ?");
        console.log("   Dites 'lab 5' pour LangGraph / Semantic Kernel");
        console.log("   (Graphes de raisonnement)");
        console.log("=".repeat(70) + "\n");
        
    } catch (error) {
        console.error("\n❌ ERREUR:", error.message);
        console.log("\n🔧 VÉRIFIEZ:");
        console.log("   1. Votre clé OPENAI_API_KEY dans .env");
        console.log("   2. Vous avez des crédits API disponibles");
        console.log("   3. Packages installés: npm install langchain @langchain/openai @langchain/core");
    }
}

// Exécution
main();
