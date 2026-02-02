/**
 * MODULE 5 - LAB 3: Planner / Executor
 * 
 * Objectif: Séparer la planification (penser) de l'exécution (agir)
 * Livrable: Capture du plan + exécution séquentielle
 */

console.log("\n🧩 MODULE 5 - LAB 3: PLANNER / EXECUTOR");
console.log("Objectif: Séparer le cerveau (planification) des mains (exécution)\n");

/**
 * PLANNER - Crée un plan d'action détaillé
 * @param {string} goal - L'objectif à atteindre
 * @returns {Array} - Liste des étapes à exécuter
 */
function planner(goal) {
    console.log("=".repeat(70));
    console.log("🧠 PHASE 1: PLANIFICATION");
    console.log("=".repeat(70));
    console.log(`\n🎯 OBJECTIF: ${goal}\n`);
    
    let plan = [];
    
    // Analyse de l'objectif et création du plan
    if (goal.toLowerCase().includes("résumé") && goal.toLowerCase().includes("actualités")) {
        console.log("📋 Analyse de l'objectif...");
        console.log("   → Tâche complexe détectée: résumé + envoi");
        console.log("   → Décomposition en étapes séquentielles\n");
        
        plan = [
            {
                id: 1,
                name: "Chercher les actualités",
                tool: "search_engine",
                description: "Rechercher les dernières actualités du jour"
            },
            {
                id: 2,
                name: "Résumer les informations",
                tool: "summarizer",
                description: "Créer un résumé concis des actualités trouvées"
            },
            {
                id: 3,
                name: "Envoyer par email",
                tool: "email_sender",
                description: "Envoyer le résumé par email au destinataire"
            }
        ];
    } else if (goal.toLowerCase().includes("rapport") || goal.toLowerCase().includes("cybersécurité")) {
        console.log("📋 Analyse de l'objectif...");
        console.log("   → Création de rapport détecté");
        console.log("   → Décomposition en étapes de recherche et rédaction\n");
        
        plan = [
            {
                id: 1,
                name: "Recherche de sources",
                tool: "web_search",
                description: "Trouver des sources fiables sur la cybersécurité"
            },
            {
                id: 2,
                name: "Collecte de données",
                tool: "data_collector",
                description: "Extraire les informations pertinentes"
            },
            {
                id: 3,
                name: "Analyse des tendances",
                tool: "analyzer",
                description: "Identifier les tendances principales"
            },
            {
                id: 4,
                name: "Rédaction du rapport",
                tool: "document_writer",
                description: "Créer un rapport structuré"
            },
            {
                id: 5,
                name: "Révision et formatage",
                tool: "formatter",
                description: "Formater le rapport en PDF"
            }
        ];
    } else if (goal.toLowerCase().includes("analyse") && goal.toLowerCase().includes("données")) {
        console.log("📋 Analyse de l'objectif...");
        console.log("   → Analyse de données détectée");
        console.log("   → Plan d'analyse scientifique\n");
        
        plan = [
            {
                id: 1,
                name: "Charger les données",
                tool: "data_loader",
                description: "Importer les données depuis la source"
            },
            {
                id: 2,
                name: "Nettoyer les données",
                tool: "data_cleaner",
                description: "Supprimer les valeurs manquantes et aberrantes"
            },
            {
                id: 3,
                name: "Analyse statistique",
                tool: "statistics_engine",
                description: "Calculer les statistiques descriptives"
            },
            {
                id: 4,
                name: "Visualisation",
                tool: "chart_generator",
                description: "Créer des graphiques explicatifs"
            }
        ];
    } else {
        // Plan par défaut
        console.log("📋 Analyse de l'objectif...");
        console.log("   → Tâche simple détectée\n");
        
        plan = [
            {
                id: 1,
                name: "Étape 1",
                tool: "generic_tool",
                description: "Première étape d'exécution"
            },
            {
                id: 2,
                name: "Étape 2",
                tool: "generic_tool",
                description: "Deuxième étape d'exécution"
            }
        ];
    }
    
    // Affichage du plan
    console.log("✅ PLAN CRÉÉ:");
    console.log("-".repeat(70));
    plan.forEach(step => {
        console.log(`   ${step.id}. ${step.name}`);
        console.log(`      📦 Outil: ${step.tool}`);
        console.log(`      📝 ${step.description}`);
        console.log();
    });
    
    console.log(`📊 TOTAL: ${plan.length} étapes planifiées\n`);
    
    return plan;
}

/**
 * EXECUTOR - Exécute le plan étape par étape
 * @param {Array} plan - Le plan à exécuter
 */
function executor(plan) {
    console.log("=".repeat(70));
    console.log("⚙️  PHASE 2: EXÉCUTION");
    console.log("=".repeat(70));
    console.log(`\n🚀 Démarrage de l'exécution de ${plan.length} étapes...\n`);
    
    const results = [];
    
    plan.forEach((step, index) => {
        console.log("-".repeat(70));
        console.log(`🔧 ÉTAPE ${step.id}/${plan.length}: ${step.name}`);
        console.log("-".repeat(70));
        console.log(`   📦 Outil utilisé: ${step.tool}`);
        console.log(`   📝 Description: ${step.description}`);
        
        // Simulation de l'exécution
        console.log(`   ⏳ Exécution en cours...`);
        
        // Résultat simulé selon l'outil
        let result = "";
        switch (step.tool) {
            case "search_engine":
            case "web_search":
                result = "✓ 15 articles d'actualités récupérés avec succès";
                break;
            case "summarizer":
                result = "✓ Résumé créé (350 mots)";
                break;
            case "email_sender":
                result = "✓ Email envoyé à destinataire@example.com";
                break;
            case "data_collector":
                result = "✓ 50 sources de données collectées";
                break;
            case "analyzer":
                result = "✓ 3 tendances principales identifiées";
                break;
            case "document_writer":
                result = "✓ Rapport de 12 pages généré";
                break;
            case "formatter":
                result = "✓ Document formaté en PDF (rapport_final.pdf)";
                break;
            case "data_loader":
                result = "✓ 10,000 lignes chargées depuis CSV";
                break;
            case "data_cleaner":
                result = "✓ 9,847 lignes valides (153 supprimées)";
                break;
            case "statistics_engine":
                result = "✓ Statistiques calculées (moyenne, médiane, écart-type)";
                break;
            case "chart_generator":
                result = "✓ 5 graphiques générés (PNG)";
                break;
            default:
                result = `✓ ${step.name} exécutée avec succès`;
        }
        
        console.log(`   ${result}`);
        console.log(`   ✅ Étape ${step.id} terminée\n`);
        
        results.push({
            step: step.id,
            name: step.name,
            tool: step.tool,
            result: result,
            status: "success"
        });
    });
    
    return results;
}

/**
 * Fonction principale - Combine Planner et Executor
 */
async function main() {
    console.log("📚 Démonstration du pattern Planner/Executor\n");
    
    // ============================================================
    // SCÉNARIO 1: Résumé d'actualités
    // ============================================================
    console.log("\n" + "█".repeat(70));
    console.log("█  SCÉNARIO 1: Préparer et envoyer un résumé d'actualités");
    console.log("█".repeat(70) + "\n");
    
    const goal1 = "Préparer un résumé des actualités du jour et l'envoyer par email";
    const plan1 = planner(goal1);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const results1 = executor(plan1);
    
    console.log("=".repeat(70));
    console.log("✅ RÉSULTATS DE L'EXÉCUTION");
    console.log("=".repeat(70));
    results1.forEach(r => {
        console.log(`   ✓ ${r.name}: ${r.status}`);
    });
    console.log("\n🎉 SCÉNARIO 1 TERMINÉ AVEC SUCCÈS!\n");
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // ============================================================
    // SCÉNARIO 2: Rapport cybersécurité
    // ============================================================
    console.log("\n" + "█".repeat(70));
    console.log("█  SCÉNARIO 2: Créer un rapport sur la cybersécurité");
    console.log("█".repeat(70) + "\n");
    
    const goal2 = "Créer un rapport complet sur la cybersécurité en 2026";
    const plan2 = planner(goal2);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const results2 = executor(plan2);
    
    console.log("=".repeat(70));
    console.log("✅ RÉSULTATS DE L'EXÉCUTION");
    console.log("=".repeat(70));
    results2.forEach(r => {
        console.log(`   ✓ ${r.name}: ${r.status}`);
    });
    console.log("\n🎉 SCÉNARIO 2 TERMINÉ AVEC SUCCÈS!\n");
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // ============================================================
    // ANALYSE FINALE
    // ============================================================
    console.log("\n" + "=".repeat(70));
    console.log("📊 ANALYSE DU PATTERN PLANNER/EXECUTOR");
    console.log("=".repeat(70));
    
    console.log("\n✅ PRINCIPE FONDAMENTAL:");
    console.log("   🧠 PLANNER = Le cerveau qui réfléchit et planifie");
    console.log("   ⚙️  EXECUTOR = Les mains qui exécutent le plan");
    console.log("   → Séparation claire des responsabilités");
    
    console.log("\n🎯 AVANTAGES:");
    console.log("   1. Planification séparée de l'exécution");
    console.log("   2. Plan modifiable avant exécution");
    console.log("   3. Réutilisation possible du même plan");
    console.log("   4. Facile à déboguer (on voit le plan complet)");
    console.log("   5. Parallélisation possible des étapes indépendantes");
    
    console.log("\n💡 DIFFÉRENCE AVEC REACT:");
    console.log("   - ReAct: Raisonne à chaque étape (réactif)");
    console.log("   - Planner/Executor: Plan complet PUIS exécution (proactif)");
    console.log("   - ReAct = adaptable | Planner/Executor = prévisible");
    
    console.log("\n🔄 WORKFLOW:");
    console.log("   Objectif → Planner (crée plan complet) → Executor (exécute séquentiellement)");
    
    console.log("\n📈 EXTENSIONS POSSIBLES:");
    console.log("   • Ajouter un VALIDATOR entre planner et executor");
    console.log("   • Permettre à l'executor de demander un nouveau plan si échec");
    console.log("   • Paralléliser les étapes indépendantes");
    console.log("   • Sauvegarder le plan pour réutilisation");
    
    console.log("\n" + "=".repeat(70));
    console.log("✅ LAB 3 TERMINÉ AVEC SUCCÈS");
    console.log("=".repeat(70));
    console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
    console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
    console.log("      - Faites défiler pour voir les 2 scénarios complets");
    console.log("      - Capturez la planification ET l'exécution");
    console.log("      - Nommez: module5_lab3_resultat.png");
    
    console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
    console.log("      - Montrez un plan complet (ex: 5 étapes du rapport)");
    console.log("      - Montrez l'exécution séquentielle de chaque étape");
    console.log("      - Expliquez la séparation Planner/Executor");
    console.log("      - Comparez avec ReAct (proactif vs réactif)");
    
    console.log("\n   3️⃣ ANALYSE À INCLURE:");
    console.log("      - Scénario 1: Plan en 3 étapes (recherche → résumé → email)");
    console.log("      - Scénario 2: Plan en 5 étapes (recherche → collecte → analyse → rédaction → format)");
    console.log("      - Avantage: voir le plan AVANT l'exécution");
    console.log("      - Principe: Le cerveau planifie, les mains exécutent");
    
    console.log("\n" + "=".repeat(70));
    console.log("🚀 PRÊT POUR LE LAB 4 ?");
    console.log("   Dites 'lab 4' pour continuer avec LangChain SequentialChain");
    console.log("   (Chaînes de raisonnement automatisées)");
    console.log("=".repeat(70) + "\n");
}

// Exécution
main();
