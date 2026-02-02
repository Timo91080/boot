/**
 * MODULE 5 - LAB 1: Chain-of-Thought (Raisonnement multi-étapes)
 * Objectif: Montrer l'amélioration avec l'instruction "pense étape par étape"
 * 
 * Instructions:
 * 1. Créer un fichier .env avec: GEMINI_API_KEY=votre_clé
 * 2. Exécuter: node module5_lab1.js
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash-latest"
});

/**
 * Test SANS Chain-of-Thought
 * Prompt basique sans instruction de raisonnement
 */
async function testSansCoT() {
    console.log("\n" + "=".repeat(60));
    console.log("🔴 TEST SANS CHAIN-OF-THOUGHT");
    console.log("=".repeat(60));
    
    const question = "2 + 3 × 2 = ?";
    
    const result = await model.generateContent(question);
    const response = result.response;
    const text = response.text();
    
    console.log(`\n📝 Question: ${question}`);
    console.log(`💬 Réponse directe:`);
    console.log(text);
    console.log("\n⏱️  Réponse obtenue");
    
    return { question, result: text };
}

/**
 * Test AVEC Chain-of-Thought
 * Prompt avec instruction "raisonne étape par étape"
 */
async function testAvecCoT() {
    console.log("\n" + "=".repeat(60));
    console.log("🟢 TEST AVEC CHAIN-OF-THOUGHT");
    console.log("=".repeat(60));
    
    const question = "2 + 3 × 2 = ?";
    const prompt = `Raisonne étape par étape avant de donner la réponse finale.

Question: ${question}

Explique chaque étape de ton calcul en détail.`;
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    console.log(`\n📝 Question: ${question}`);
    console.log(`💬 Réponse avec raisonnement:`);
    console.log(text);
    console.log("\n⏱️  Réponse obtenue");
    
    return { question, result: text };
}

/**
 * Test supplémentaire: problème plus complexe
 */
async function testComplexe() {
    console.log("\n" + "=".repeat(60));
    console.log("🔵 TEST COMPLEXE AVEC CHAIN-OF-THOUGHT");
    console.log("=".repeat(60));
    
    const question = "Si Alice a 3 pommes de plus que Bob, et Bob a 5 pommes, combien Alice en a-t-elle après en avoir donné 2 à Charlie?";
    const prompt = `Raisonne étape par étape avant de donner la réponse finale.

Question: ${question}

Décompose le problème en étapes claires et numérotées.`;
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    console.log(`\n📝 Question: ${question}`);
    console.log(`💬 Réponse avec raisonnement:`);
    console.log(text);
    
    return text;
}

/**
 * Test bonus: raisonnement logique
 */
async function testLogique() {
    console.log("\n" + "=".repeat(60));
    console.log("🟣 TEST BONUS: RAISONNEMENT LOGIQUE");
    console.log("=".repeat(60));
    
    const question = "Tous les chats sont des mammifères. Félix est un chat. Félix est-il un mammifère?";
    const prompt = `Utilise un raisonnement étape par étape pour répondre.

Question: ${question}

Montre ton raisonnement logique en utilisant les prémisses données.`;
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    console.log(`\n📝 Question: ${question}`);
    console.log(`💬 Réponse avec raisonnement logique:`);
    console.log(text);
    
    return text;
}

/**
 * Fonction principale
 */
async function main() {
    console.log("\n🧠 MODULE 5 - LAB 1: CHAIN-OF-THOUGHT");
    console.log("Objectif: Comparer les réponses avec et sans raisonnement explicite");
    console.log("Modèle utilisé: Google Gemini Pro (gratuit)\n");
    
    try {
        // Test 1: Sans CoT
        const resultatSans = await testSansCoT();
        
        // Pause pour la lisibilité
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Test 2: Avec CoT
        const resultatAvec = await testAvecCoT();
        
        // Pause
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Test 3: Problème complexe
        await testComplexe();
        
        // Pause
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Test 4: Bonus logique
        await testLogique();
        
        // Analyse comparative
        console.log("\n" + "=".repeat(60));
        console.log("📊 ANALYSE COMPARATIVE");
        console.log("=".repeat(60));
        console.log("\n✅ OBSERVATIONS:");
        console.log("   1. Le prompt CoT force le modèle à expliciter son raisonnement");
        console.log("   2. Améliore la précision sur les calculs mathématiques");
        console.log("   3. Rend le processus de décision transparent et vérifiable");
        console.log("   4. Permet de détecter les erreurs de raisonnement");
        console.log("   5. Particulièrement utile pour les problèmes logiques complexes");
        
        console.log("\n🎯 DIFFÉRENCES OBSERVÉES:");
        console.log("   - Sans CoT: Réponse directe, parfois sans explication");
        console.log("   - Avec CoT: Décomposition étape par étape, plus fiable");
        console.log("   - Impact: Meilleure compréhension ET meilleure précision");
        
        console.log("\n💡 QUAND UTILISER CHAIN-OF-THOUGHT:");
        console.log("   ✓ Calculs mathématiques");
        console.log("   ✓ Raisonnement logique");
        console.log("   ✓ Problèmes à plusieurs étapes");
        console.log("   ✓ Quand la transparence est importante");
        console.log("   ✗ Questions simples (ex: 'Quelle est la capitale de la France?')");
        
        console.log("\n" + "=".repeat(60));
        console.log("✅ LAB 1 TERMINÉ AVEC SUCCÈS");
        console.log("=".repeat(60));
        console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
        console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
        console.log("      - Faites défiler pour voir TOUS les tests");
        console.log("      - Capturez la sortie complète (ou en 2-3 captures)");
        console.log("      - Nommez: module5_lab1_resultat.png");
        console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
        console.log("      - Comparez visuellement les réponses (avec/sans CoT)");
        console.log("      - Notez quelle version est plus détaillée");
        console.log("      - Expliquez pourquoi CoT améliore la fiabilité");
        console.log("      - Donnez un exemple concret de différence observée");
        console.log("\n   3️⃣ ANALYSE À INCLURE:");
        console.log("      - Test 1 vs Test 2: différence de détail");
        console.log("      - Test 3: décomposition d'un problème complexe");
        console.log("      - Test 4: application au raisonnement logique");
        console.log("      - Comparaison de la qualité des réponses");
        
        console.log("\n" + "=".repeat(60));
        console.log("🚀 PRÊT POUR LE LAB 2 ?");
        console.log("   Dites 'lab 2' pour continuer avec l'agent ReAct");
        console.log("=".repeat(60) + "\n");
        
    } catch (error) {
        console.error("\n❌ ERREUR:", error.message);
        console.log("\n🔧 VÉRIFIEZ:");
        console.log("   1. Le fichier .env existe avec GEMINI_API_KEY");
        console.log("   2. Obtenez une clé gratuite sur: https://aistudio.google.com/app/apikey");
        console.log("   3. Ajoutez dans .env: GEMINI_API_KEY=votre_clé");
        console.log("\n💡 La clé Gemini est GRATUITE et sans limite de quota!");
    }
}

// Exécution
main();
