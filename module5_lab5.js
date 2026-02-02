/**
 * MODULE 5 - LAB 5: LangGraph / Semantic Kernel (Graphes de raisonnement)
 * 
 * Objectif: Représenter un raisonnement comme un graphe logique
 * Livrable: Visualisation du graphe + exécution des nœuds
 */

console.log("\n🕸️  MODULE 5 - LAB 5: LANGGRAPH / SEMANTIC KERNEL");
console.log("Objectif: Orchestrer les agents avec des graphes logiques\n");

/**
 * Classe représentant un nœud dans le graphe
 */
class GraphNode {
    constructor(id, name, type, action) {
        this.id = id;
        this.name = name;
        this.type = type; // 'start', 'process', 'decision', 'end'
        this.action = action;
        this.next = [];
        this.executed = false;
        this.result = null;
    }
    
    addEdge(targetNode) {
        this.next.push(targetNode);
    }
    
    async execute(context) {
        console.log(`\n🔵 Exécution du nœud: ${this.name}`);
        console.log(`   Type: ${this.type}`);
        
        if (this.action) {
            this.result = await this.action(context);
            console.log(`   ✅ Résultat: ${this.result}`);
        }
        
        this.executed = true;
        return this.result;
    }
}

/**
 * Classe représentant le graphe d'exécution
 */
class ExecutionGraph {
    constructor(name) {
        this.name = name;
        this.nodes = new Map();
        this.startNode = null;
    }
    
    addNode(node) {
        this.nodes.set(node.id, node);
        if (node.type === 'start') {
            this.startNode = node;
        }
        return node;
    }
    
    setEdge(fromId, toId) {
        const fromNode = this.nodes.get(fromId);
        const toNode = this.nodes.get(toId);
        if (fromNode && toNode) {
            fromNode.addEdge(toNode);
        }
    }
    
    visualize() {
        console.log("\n" + "=".repeat(70));
        console.log(`📊 VISUALISATION DU GRAPHE: ${this.name}`);
        console.log("=".repeat(70));
        
        console.log("\n🗺️  Structure du graphe:\n");
        
        for (const [id, node] of this.nodes) {
            const nextNodes = node.next.map(n => n.name).join(', ');
            const arrow = node.next.length > 0 ? '→' : '●';
            console.log(`   [${node.id}] ${node.name} (${node.type})`);
            if (node.next.length > 0) {
                console.log(`      ${arrow} ${nextNodes}`);
            }
        }
        
        console.log("\n📈 Diagramme ASCII:\n");
        this.printASCIIDiagram();
    }
    
    printASCIIDiagram() {
        const visited = new Set();
        const lines = [];
        
        const traverse = (node, indent = 0) => {
            if (visited.has(node.id)) return;
            visited.add(node.id);
            
            const prefix = '  '.repeat(indent);
            const icon = node.type === 'start' ? '🟢' : 
                        node.type === 'end' ? '🔴' : 
                        node.type === 'decision' ? '🔶' : '🔵';
            
            lines.push(`${prefix}${icon} ${node.name}`);
            
            node.next.forEach((nextNode, index) => {
                const isLast = index === node.next.length - 1;
                lines.push(`${prefix}${isLast ? '└─' : '├─'}→`);
                traverse(nextNode, indent + 1);
            });
        };
        
        if (this.startNode) {
            traverse(this.startNode);
        }
        
        lines.forEach(line => console.log(`   ${line}`));
    }
    
    async run(initialContext = {}) {
        console.log("\n" + "=".repeat(70));
        console.log(`⚡ EXÉCUTION DU GRAPHE: ${this.name}`);
        console.log("=".repeat(70));
        
        let context = { ...initialContext };
        let currentNode = this.startNode;
        const executionPath = [];
        
        while (currentNode) {
            executionPath.push(currentNode.name);
            const result = await currentNode.execute(context);
            
            if (result !== null && result !== undefined) {
                context[currentNode.id] = result;
            }
            
            // Détermine le prochain nœud
            if (currentNode.next.length === 0) {
                break;
            } else if (currentNode.next.length === 1) {
                currentNode = currentNode.next[0];
            } else {
                // Décision basée sur le résultat
                currentNode = currentNode.next[0]; // Simplifié
            }
            
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        console.log("\n📍 CHEMIN D'EXÉCUTION:");
        console.log(`   ${executionPath.join(' → ')}`);
        
        return context;
    }
}

/**
 * SCÉNARIO 1: Graphe de recherche et synthèse
 */
async function scenario1_ResearchGraph() {
    console.log("\n" + "█".repeat(70));
    console.log("█  SCÉNARIO 1: Graphe de Recherche et Synthèse");
    console.log("█".repeat(70));
    
    const graph = new ExecutionGraph("Recherche sur la Cybersécurité");
    
    // Création des nœuds
    const start = graph.addNode(new GraphNode(
        'start',
        'Initialisation',
        'start',
        (ctx) => {
            console.log("   📋 Préparation de la recherche...");
            return "Recherche initialisée";
        }
    ));
    
    const search = graph.addNode(new GraphNode(
        'search',
        'Recherche de sources',
        'process',
        async (ctx) => {
            console.log("   🔍 Recherche de sources sur le web...");
            await new Promise(resolve => setTimeout(resolve, 1000));
            return "50 sources trouvées";
        }
    ));
    
    const filter = graph.addNode(new GraphNode(
        'filter',
        'Filtrage des sources',
        'process',
        (ctx) => {
            console.log("   🎯 Filtrage des sources pertinentes...");
            return "15 sources de qualité sélectionnées";
        }
    ));
    
    const synthesize = graph.addNode(new GraphNode(
        'synthesize',
        'Synthèse des informations',
        'process',
        (ctx) => {
            console.log("   📝 Création de la synthèse...");
            return "Synthèse de 5 pages créée";
        }
    ));
    
    const verify = graph.addNode(new GraphNode(
        'verify',
        'Vérification',
        'decision',
        (ctx) => {
            console.log("   ✓ Vérification de la qualité...");
            return "Qualité validée";
        }
    ));
    
    const end = graph.addNode(new GraphNode(
        'end',
        'Rapport final',
        'end',
        (ctx) => {
            console.log("   🎉 Génération du rapport final...");
            return "Rapport complet sur la cybersécurité";
        }
    ));
    
    // Création des arêtes (edges)
    graph.setEdge('start', 'search');
    graph.setEdge('search', 'filter');
    graph.setEdge('filter', 'synthesize');
    graph.setEdge('synthesize', 'verify');
    graph.setEdge('verify', 'end');
    
    // Visualisation
    graph.visualize();
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Exécution
    const result = await graph.run({ topic: "Cybersécurité 2026" });
    
    console.log("\n✅ RÉSULTAT FINAL:");
    console.log(`   ${result.end}`);
    
    return graph;
}

/**
 * SCÉNARIO 2: Graphe avec branchement conditionnel
 */
async function scenario2_ConditionalGraph() {
    console.log("\n\n" + "█".repeat(70));
    console.log("█  SCÉNARIO 2: Graphe avec Décisions Conditionnelles");
    console.log("█".repeat(70));
    
    const graph = new ExecutionGraph("Traitement de Requête Client");
    
    // Nœuds
    const start = graph.addNode(new GraphNode(
        'start',
        'Réception requête',
        'start',
        (ctx) => {
            console.log("   📨 Réception de la requête client...");
            return "Requête reçue";
        }
    ));
    
    const analyze = graph.addNode(new GraphNode(
        'analyze',
        'Analyse sentiment',
        'process',
        (ctx) => {
            console.log("   🤖 Analyse du sentiment de la requête...");
            return "Sentiment: Urgent";
        }
    ));
    
    const classify = graph.addNode(new GraphNode(
        'classify',
        'Classification',
        'decision',
        (ctx) => {
            console.log("   🏷️  Classification de la demande...");
            return "Catégorie: Support technique";
        }
    ));
    
    const prioritize = graph.addNode(new GraphNode(
        'prioritize',
        'Priorisation',
        'process',
        (ctx) => {
            console.log("   ⚡ Priorisation: HAUTE");
            return "Priorité haute assignée";
        }
    ));
    
    const route = graph.addNode(new GraphNode(
        'route',
        'Routage vers expert',
        'process',
        (ctx) => {
            console.log("   👤 Routage vers expert technique...");
            return "Ticket créé pour expert";
        }
    ));
    
    const notify = graph.addNode(new GraphNode(
        'notify',
        'Notification client',
        'end',
        (ctx) => {
            console.log("   📧 Envoi de notification au client...");
            return "Client notifié - Prise en charge sous 2h";
        }
    ));
    
    // Arêtes
    graph.setEdge('start', 'analyze');
    graph.setEdge('analyze', 'classify');
    graph.setEdge('classify', 'prioritize');
    graph.setEdge('prioritize', 'route');
    graph.setEdge('route', 'notify');
    
    // Visualisation
    graph.visualize();
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Exécution
    const result = await graph.run({ 
        requete: "Mon système est down depuis 2h",
        client: "Enterprise_Corp"
    });
    
    console.log("\n✅ RÉSULTAT FINAL:");
    console.log(`   ${result.notify}`);
    
    return graph;
}

/**
 * SCÉNARIO 3: Graphe complexe multi-branches
 */
async function scenario3_ComplexGraph() {
    console.log("\n\n" + "█".repeat(70));
    console.log("█  SCÉNARIO 3: Graphe Multi-Agent Complexe");
    console.log("█".repeat(70));
    
    const graph = new ExecutionGraph("Pipeline ML Automatisé");
    
    // Nœuds
    const nodes = [
        new GraphNode('start', 'Démarrage pipeline', 'start', 
            (ctx) => "Pipeline ML initialisé"),
        new GraphNode('load', 'Chargement données', 'process', 
            (ctx) => "10,000 samples chargés"),
        new GraphNode('clean', 'Nettoyage', 'process', 
            (ctx) => "9,847 samples valides"),
        new GraphNode('feature', 'Feature engineering', 'process', 
            (ctx) => "25 features créées"),
        new GraphNode('train', 'Entraînement modèle', 'process', 
            (ctx) => "Modèle entraîné (Accuracy: 94%)"),
        new GraphNode('eval', 'Évaluation', 'decision', 
            (ctx) => "Performance acceptable"),
        new GraphNode('deploy', 'Déploiement', 'end', 
            (ctx) => "Modèle déployé en production")
    ];
    
    nodes.forEach(node => graph.addNode(node));
    
    // Arêtes séquentielles
    graph.setEdge('start', 'load');
    graph.setEdge('load', 'clean');
    graph.setEdge('clean', 'feature');
    graph.setEdge('feature', 'train');
    graph.setEdge('train', 'eval');
    graph.setEdge('eval', 'deploy');
    
    // Visualisation
    graph.visualize();
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Exécution
    const result = await graph.run({ 
        dataset: "customer_data.csv",
        model_type: "RandomForest"
    });
    
    console.log("\n✅ RÉSULTAT FINAL:");
    console.log(`   ${result.deploy}`);
    
    return graph;
}

/**
 * Fonction principale
 */
async function main() {
    console.log("📚 Démonstration de LangGraph - Graphes de raisonnement\n");
    
    // Scénario 1
    await scenario1_ResearchGraph();
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Scénario 2
    await scenario2_ConditionalGraph();
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Scénario 3
    await scenario3_ComplexGraph();
    
    // Analyse finale
    console.log("\n\n" + "=".repeat(70));
    console.log("📊 ANALYSE DES GRAPHES DE RAISONNEMENT");
    console.log("=".repeat(70));
    
    console.log("\n✅ CONCEPTS CLÉS:");
    console.log("   🔵 NŒUDS: Représentent des tâches/décisions");
    console.log("   ➡️  ARÊTES: Définissent le flux d'exécution");
    console.log("   🌊 FLUX: Navigation séquentielle ou conditionnelle");
    console.log("   📊 ÉTAT: Contexte partagé entre les nœuds");
    
    console.log("\n🎯 AVANTAGES DES GRAPHES:");
    console.log("   1. Visualisation claire du workflow");
    console.log("   2. Logique complexe avec branchements");
    console.log("   3. Réutilisation de sous-graphes");
    console.log("   4. Parallélisation possible");
    console.log("   5. Debugging facilité (trace du chemin)");
    console.log("   6. Modification dynamique du graphe");
    
    console.log("\n💡 DIFFÉRENCE AVEC LES AUTRES PATTERNS:");
    console.log("   - Chain-of-Thought: Linéaire, pensée interne");
    console.log("   - ReAct: Boucle réactive simple");
    console.log("   - Planner/Executor: Plan séquentiel fixe");
    console.log("   - Sequential Chain: Pipeline linéaire");
    console.log("   - LangGraph: Graphe avec branchements et conditions");
    
    console.log("\n🔄 TYPES DE NŒUDS:");
    console.log("   🟢 START: Point d'entrée du graphe");
    console.log("   🔵 PROCESS: Exécution d'une tâche");
    console.log("   🔶 DECISION: Branchement conditionnel");
    console.log("   🔴 END: Point de sortie");
    
    console.log("\n📈 CAS D'USAGE:");
    console.log("   • Workflows d'entreprise complexes");
    console.log("   • Pipelines ML/AI avec validation");
    console.log("   • Systèmes multi-agents orchestrés");
    console.log("   • Automatisation avec décisions conditionnelles");
    console.log("   • Processus métier avec approbations");
    
    console.log("\n🛠️  OUTILS SIMILAIRES:");
    console.log("   • LangGraph (LangChain)");
    console.log("   • Semantic Kernel Planners (Microsoft)");
    console.log("   • Apache Airflow (Data Engineering)");
    console.log("   • Prefect / Dagster (Workflow orchestration)");
    
    console.log("\n" + "=".repeat(70));
    console.log("✅ LAB 5 TERMINÉ AVEC SUCCÈS");
    console.log("=".repeat(70));
    console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
    console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
    console.log("      - Capturez les 3 scénarios avec leurs graphes");
    console.log("      - Montrez les visualisations ASCII");
    console.log("      - Montrez les exécutions complètes");
    console.log("      - Nommez: module5_lab5_resultat.png");
    
    console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
    console.log("      - Choisissez 1 graphe (ex: Scénario 1)");
    console.log("      - Dessinez le graphe (ou screenshot de l'ASCII)");
    console.log("      - Expliquez chaque nœud et arête");
    console.log("      - Montrez le chemin d'exécution");
    console.log("      - Comparez avec les patterns précédents");
    
    console.log("\n   3️⃣ SCHÉMA À INCLURE:");
    console.log("      - Diagramme du graphe (ASCII ou dessiné)");
    console.log("      - Légende des types de nœuds");
    console.log("      - Flux d'exécution avec flèches");
    console.log("      - Exemple: Start → Search → Filter → Synthesize → Verify → End");
    
    console.log("\n   🎨 BONUS - Créer un diagramme Mermaid:");
    console.log("      graph TD");
    console.log("          A[Initialisation] --> B[Recherche]");
    console.log("          B --> C[Filtrage]");
    console.log("          C --> D[Synthèse]");
    console.log("          D --> E[Vérification]");
    console.log("          E --> F[Rapport final]");
    
    console.log("\n" + "=".repeat(70));
    console.log("🎉 MODULE 5 COMPLET - TOUS LES LABS TERMINÉS!");
    console.log("=".repeat(70));
    console.log("\n📦 RÉCAPITULATIF DES 5 LABS:");
    console.log("   ✅ Lab 1: Chain-of-Thought (Raisonnement étape par étape)");
    console.log("   ✅ Lab 2: ReAct (Thought → Action → Observation → Reflection)");
    console.log("   ✅ Lab 3: Planner/Executor (Cerveau planifie, mains exécutent)");
    console.log("   ✅ Lab 4: Sequential Chains (Pipeline de transformations)");
    console.log("   ✅ Lab 5: LangGraph (Graphes avec branchements)");
    
    console.log("\n📝 POUR LE RENDU FINAL:");
    console.log("   1. Compiler toutes vos captures (5 labs)");
    console.log("   2. Créer le PDF (6-8 pages) avec:");
    console.log("      - Introduction aux agents de raisonnement");
    console.log("      - 1 section par lab avec captures + analyse");
    console.log("      - Schémas/graphes de représentation");
    console.log("      - Tableau comparatif des 5 approches");
    console.log("      - Conclusion sur quand utiliser chaque pattern");
    console.log("   3. Nommer: Module5_NomPrenom.pdf");
    console.log("   4. Soumettre avant: Dimanche 23h59");
    
    console.log("\n📊 TABLEAU COMPARATIF SUGGÉRÉ:");
    console.log("   ┌─────────────────┬──────────────┬───────────────┬──────────────┐");
    console.log("   │ Pattern         │ Complexité   │ Adaptabilité  │ Cas d'usage  │");
    console.log("   ├─────────────────┼──────────────┼───────────────┼──────────────┤");
    console.log("   │ Chain-of-Thought│ Faible       │ Faible        │ Calculs      │");
    console.log("   │ ReAct           │ Moyenne      │ Haute         │ Agents       │");
    console.log("   │ Planner/Executor│ Moyenne      │ Moyenne       │ Workflows    │");
    console.log("   │ Sequential Chain│ Moyenne      │ Faible        │ Pipelines    │");
    console.log("   │ LangGraph       │ Haute        │ Très haute    │ Complexe     │");
    console.log("   └─────────────────┴──────────────┴───────────────┴──────────────┘");
    
    console.log("\n🌟 FÉLICITATIONS! Vous maîtrisez maintenant:");
    console.log("   • Le raisonnement multi-étapes");
    console.log("   • Les patterns d'agents IA");
    console.log("   • L'orchestration de workflows complexes");
    console.log("   • Les graphes de raisonnement");
    
    console.log("\n" + "=".repeat(70) + "\n");
}

// Exécution
main();
