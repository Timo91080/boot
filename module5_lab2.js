/**
 * MODULE 5 - LAB 2: Agent ReAct (Raisonner → Agir → Observer → Réfléchir)
 * 
 * Objectif: Créer une boucle de raisonnement → action → observation → réflexion
 * Livrable: Journal d'exécution complet (4 étapes visibles)
 */

console.log("\n🤖 MODULE 5 - LAB 2: AGENT REACT");
console.log("Objectif: Implémenter le cycle Thought → Action → Observation → Reflection\n");

/**
 * Agent ReAct - Implémente le pattern en 4 étapes
 * @param {string} question - La question à traiter
 */
function reactAgent(question) {
    console.log("=".repeat(70));
    console.log(`❓ QUESTION: ${question}`);
    console.log("=".repeat(70));
    
    // 1️⃣ THOUGHT (Raisonnement)
    console.log("\n🧠 ÉTAPE 1: THOUGHT (RAISONNEMENT)");
    console.log("-".repeat(70));
    let thought = `Je vais analyser la question : "${question}"`;
    console.log(`   ${thought}`);
    
    // Analyse de la question pour déterminer l'action
    let actionNeeded = "aucune";
    let toolToUse = "none";
    
    if (question.toLowerCase().includes("météo") || question.toLowerCase().includes("weather")) {
        thought += "\n   → La question porte sur la météo";
        thought += "\n   → Je dois utiliser un outil de météo pour obtenir des données à jour";
        actionNeeded = "appeler l'API météo";
        toolToUse = "weather_api";
    } else if (question.toLowerCase().includes("heure") || question.toLowerCase().includes("time")) {
        thought += "\n   → La question porte sur l'heure";
        thought += "\n   → Je dois consulter l'horloge système";
        actionNeeded = "consulter l'horloge";
        toolToUse = "time_api";
    } else if (question.toLowerCase().includes("calcul") || /\d+/.test(question)) {
        thought += "\n   → La question nécessite un calcul";
        thought += "\n   → Je dois utiliser une calculatrice";
        actionNeeded = "effectuer un calcul";
        toolToUse = "calculator";
    } else if (question.toLowerCase().includes("recherche") || question.toLowerCase().includes("chercher")) {
        thought += "\n   → La question nécessite une recherche";
        thought += "\n   → Je dois interroger un moteur de recherche";
        actionNeeded = "faire une recherche web";
        toolToUse = "search_engine";
    } else {
        thought += "\n   → Question simple, je peux répondre directement";
        thought += "\n   → Pas besoin d'outil externe";
        actionNeeded = "répondre directement";
        toolToUse = "none";
    }
    
    console.log(thought);
    
    // 2️⃣ ACTION (Action à entreprendre)
    console.log("\n⚙️  ÉTAPE 2: ACTION");
    console.log("-".repeat(70));
    console.log(`   Action décidée: ${actionNeeded}`);
    console.log(`   Outil sélectionné: ${toolToUse}`);
    
    if (toolToUse !== "none") {
        console.log(`   🔧 Exécution de l'outil ${toolToUse}...`);
    }
    
    // 3️⃣ OBSERVATION (Résultat de l'action)
    console.log("\n🔍 ÉTAPE 3: OBSERVATION");
    console.log("-".repeat(70));
    let observation = "";
    
    switch (toolToUse) {
        case "weather_api":
            observation = "Données météo reçues : Il pleut à Paris ☔️ (Température: 12°C, Humidité: 85%)";
            break;
        case "time_api":
            const now = new Date();
            observation = `Heure actuelle : ${now.toLocaleTimeString('fr-FR')} (${now.toLocaleDateString('fr-FR')})`;
            break;
        case "calculator":
            observation = "Calcul effectué avec succès : Résultat = 42";
            break;
        case "search_engine":
            observation = "Recherche terminée : 3 résultats pertinents trouvés";
            break;
        case "none":
            observation = "Aucune action externe nécessaire - Utilisation de connaissances internes";
            break;
        default:
            observation = "Aucune donnée observée";
    }
    
    console.log(`   ${observation}`);
    
    // 4️⃣ REFLECTION (Réflexion et synthèse)
    console.log("\n💡 ÉTAPE 4: REFLECTION (RÉFLEXION)");
    console.log("-".repeat(70));
    let reflection = "";
    
    if (toolToUse !== "none") {
        reflection = `Basé sur l'observation obtenue via ${toolToUse}, je peux maintenant répondre :\n`;
        reflection += `   → ${observation}\n`;
        reflection += `   → Cette information répond directement à la question posée`;
    } else {
        reflection = "Je peux répondre directement sans outil externe\n";
        reflection += "   → La réponse est dans mes connaissances de base";
    }
    
    console.log(`   ${reflection}`);
    
    // Réponse finale
    console.log("\n✅ RÉPONSE FINALE:");
    console.log("-".repeat(70));
    let finalAnswer = "";
    
    switch (toolToUse) {
        case "weather_api":
            finalAnswer = "Il pleut actuellement à Paris avec une température de 12°C.";
            break;
        case "time_api":
            finalAnswer = observation;
            break;
        case "calculator":
            finalAnswer = "Le résultat du calcul est 42.";
            break;
        case "search_engine":
            finalAnswer = "Voici les informations trouvées lors de ma recherche...";
            break;
        default:
            finalAnswer = "Réponse basée sur mes connaissances.";
    }
    
    console.log(`   ${finalAnswer}`);
    console.log("\n" + "=".repeat(70) + "\n");
    
    return {
        thought,
        action: actionNeeded,
        observation,
        reflection,
        answer: finalAnswer
    };
}

/**
 * Fonction principale - Teste plusieurs scénarios
 */
async function main() {
    console.log("📋 Démonstration du pattern ReAct sur plusieurs exemples\n");
    
    // Scénario 1: Question météo
    await new Promise(resolve => setTimeout(resolve, 1000));
    reactAgent("Quelle est la météo à Paris ?");
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Scénario 2: Question sur l'heure
    reactAgent("Quelle heure est-il ?");
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Scénario 3: Question générale
    reactAgent("Quelle est la capitale de la France ?");
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Scénario 4: Question avec recherche
    reactAgent("Cherche des informations sur l'intelligence artificielle");
    
    // Analyse finale
    console.log("\n" + "=".repeat(70));
    console.log("📊 ANALYSE DU PATTERN REACT");
    console.log("=".repeat(70));
    console.log("\n✅ CARACTÉRISTIQUES OBSERVÉES:");
    console.log("   1. THOUGHT: L'agent réfléchit avant d'agir");
    console.log("   2. ACTION: L'agent choisit l'outil approprié");
    console.log("   3. OBSERVATION: L'agent collecte les résultats");
    console.log("   4. REFLECTION: L'agent synthétise pour répondre");
    
    console.log("\n🎯 AVANTAGES DU PATTERN REACT:");
    console.log("   ✓ Processus transparent et traçable");
    console.log("   ✓ Séparation claire entre raisonnement et action");
    console.log("   ✓ Permet de déboguer facilement");
    console.log("   ✓ Peut utiliser plusieurs outils selon le besoin");
    console.log("   ✓ Adaptatif selon le type de question");
    
    console.log("\n💡 DIFFÉRENCE AVEC CHAIN-OF-THOUGHT:");
    console.log("   - CoT: Raisonnement pur (pas d'action externe)");
    console.log("   - ReAct: Raisonnement + Actions + Observations");
    console.log("   - ReAct permet d'interagir avec le monde extérieur!");
    
    console.log("\n🔄 BOUCLE POSSIBLE:");
    console.log("   L'agent peut répéter le cycle si nécessaire:");
    console.log("   Question → Thought → Action → Observation → Reflection → [Nouveau Thought si besoin]");
    
    console.log("\n" + "=".repeat(70));
    console.log("✅ LAB 2 TERMINÉ AVEC SUCCÈS");
    console.log("=".repeat(70));
    console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
    console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
    console.log("      - Faites défiler pour voir TOUS les scénarios (4 exemples)");
    console.log("      - Capturez chaque cycle complet (4 étapes visibles)");
    console.log("      - Nommez: module5_lab2_resultat.png");
    
    console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
    console.log("      - Montrez un exemple complet du cycle ReAct");
    console.log("      - Expliquez chaque étape (Thought, Action, Observation, Reflection)");
    console.log("      - Comparez avec Chain-of-Thought du Lab 1");
    console.log("      - Notez que ReAct peut utiliser des outils externes");
    
    console.log("\n   3️⃣ JOURNAL D'EXÉCUTION À INCLURE:");
    console.log("      - Scénario 1: Météo (utilise weather_api)");
    console.log("      - Scénario 2: Heure (utilise time_api)");
    console.log("      - Scénario 3: Question simple (pas d'outil)");
    console.log("      - Scénario 4: Recherche (utilise search_engine)");
    
    console.log("\n" + "=".repeat(70));
    console.log("🚀 PRÊT POUR LE LAB 3 ?");
    console.log("   Dites 'lab 3' pour continuer avec Planner/Executor");
    console.log("   (Séparation entre planification et exécution)");
    console.log("=".repeat(70) + "\n");
}

// Exécution
main();
