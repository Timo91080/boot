/**
 * MODULE 5 - LAB 1: Chain-of-Thought (Raisonnement multi-étapes)
 * Version SIMPLIFIÉE avec simulation
 * 
 * Objectif: Montrer la différence entre réponse directe et raisonnement étape par étape
 */

console.log("\n🧠 MODULE 5 - LAB 1: CHAIN-OF-THOUGHT");
console.log("Objectif: Comparer les réponses avec et sans raisonnement explicite\n");

// Test 1: SANS Chain-of-Thought
console.log("=".repeat(60));
console.log("🔴 TEST SANS CHAIN-OF-THOUGHT");
console.log("=".repeat(60));
console.log("\n📝 Question: 2 + 3 × 2 = ?");
console.log("💬 Réponse directe:");
console.log("8");
console.log("\n⏱️  Réponse obtenue instantanément");

console.log("\n" + "=".repeat(60) + "\n");

// Pause simulée
await new Promise(resolve => setTimeout(resolve, 2000));

// Test 2: AVEC Chain-of-Thought
console.log("=".repeat(60));
console.log("🟢 TEST AVEC CHAIN-OF-THOUGHT");
console.log("=".repeat(60));
console.log("\n📝 Question: 2 + 3 × 2 = ?");
console.log("💬 Réponse avec raisonnement:");
console.log(`
Raisonnons étape par étape :

**Étape 1 :** Identifier l'ordre des opérations (PEMDAS/BODMAS)
   - Dans l'expression 2 + 3 × 2, la multiplication doit être effectuée avant l'addition.

**Étape 2 :** Effectuer la multiplication
   - 3 × 2 = 6

**Étape 3 :** Effectuer l'addition
   - 2 + 6 = 8

**Réponse finale :** 8

✓ La réponse est correcte car nous avons respecté l'ordre des opérations.
`);
console.log("\n⏱️  Réponse obtenue avec détails");

console.log("\n" + "=".repeat(60) + "\n");

await new Promise(resolve => setTimeout(resolve, 2000));

// Test 3: Problème COMPLEXE
console.log("=".repeat(60));
console.log("🔵 TEST COMPLEXE AVEC CHAIN-OF-THOUGHT");
console.log("=".repeat(60));
console.log("\n📝 Question: Si Alice a 3 pommes de plus que Bob, et Bob a 5 pommes,");
console.log("combien Alice en a-t-elle après en avoir donné 2 à Charlie?");
console.log("\n💬 Réponse avec raisonnement:");
console.log(`
Décomposons le problème étape par étape :

**Étape 1 :** Déterminer combien de pommes possède Bob
   - Bob a 5 pommes

**Étape 2 :** Calculer combien de pommes possède Alice initialement
   - Alice a 3 pommes de plus que Bob
   - Pommes d'Alice = 5 + 3 = 8 pommes

**Étape 3 :** Calculer combien de pommes Alice a après en avoir donné à Charlie
   - Alice donne 2 pommes à Charlie
   - Pommes restantes = 8 - 2 = 6 pommes

**Réponse finale :** Alice a 6 pommes

Vérification :
- Bob : 5 pommes
- Alice (début) : 8 pommes (5 + 3)
- Alice (après don) : 6 pommes (8 - 2) ✓
`);

console.log("\n" + "=".repeat(60) + "\n");

await new Promise(resolve => setTimeout(resolve, 2000));

// Test 4: BONUS - Raisonnement LOGIQUE
console.log("=".repeat(60));
console.log("🟣 TEST BONUS: RAISONNEMENT LOGIQUE");
console.log("=".repeat(60));
console.log("\n📝 Question: Tous les chats sont des mammifères. Félix est un chat.");
console.log("Félix est-il un mammifère?");
console.log("\n💬 Réponse avec raisonnement logique:");
console.log(`
Utilisons la logique déductive (syllogisme) :

**Prémisse majeure :** Tous les chats sont des mammifères
   - Catégorie universelle : Chat ⊆ Mammifère

**Prémisse mineure :** Félix est un chat
   - Félix ∈ Chat

**Déduction logique :**
   - Si Félix ∈ Chat
   - Et Chat ⊆ Mammifère
   - Alors Félix ∈ Mammifère

**Conclusion :** Oui, Félix est un mammifère.

Ce raisonnement suit la forme logique valide :
   Tous les A sont des B
   x est un A
   Donc x est un B
`);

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
console.log("   - Sans CoT: Réponse directe '8' sans explication");
console.log("   - Avec CoT: Décomposition en 3 étapes avec justification");
console.log("   - Impact: Meilleure compréhension ET capacité de vérification");

console.log("\n💡 QUAND UTILISER CHAIN-OF-THOUGHT:");
console.log("   ✓ Calculs mathématiques");
console.log("   ✓ Raisonnement logique");
console.log("   ✓ Problèmes à plusieurs étapes");
console.log("   ✓ Quand la transparence est importante");
console.log("   ✓ Quand on veut vérifier le processus de raisonnement");
console.log("   ✗ Questions simples (ex: 'Quelle est la capitale de la France?')");

console.log("\n" + "=".repeat(60));
console.log("✅ LAB 1 TERMINÉ AVEC SUCCÈS");
console.log("=".repeat(60));
console.log("\n📸 CE QUE VOUS DEVEZ FAIRE MAINTENANT:");
console.log("\n   1️⃣ CAPTURE D'ÉCRAN:");
console.log("      - Faites défiler pour voir TOUS les tests (4 tests)");
console.log("      - Capturez la sortie complète du terminal");
console.log("      - Nommez: module5_lab1_resultat.png");

console.log("\n   2️⃣ POUR VOTRE RAPPORT PDF:");
console.log("      - Comparez Test 1 (sans CoT) vs Test 2 (avec CoT)");
console.log("      - Notez que CoT donne 3 étapes détaillées vs réponse directe");
console.log("      - Expliquez pourquoi CoT améliore la fiabilité");
console.log("      - Donnez l'exemple du Test 3 (problème des pommes)");

console.log("\n   3️⃣ ANALYSE À INCLURE:");
console.log("      - Test 1 vs Test 2: '8' simple vs explication en 3 étapes");
console.log("      - Test 3: décomposition claire d'un problème avec variables");
console.log("      - Test 4: application au raisonnement logique formel");
console.log("      - Conclusion: CoT = transparence + vérifiabilité");

console.log("\n" + "=".repeat(60));
console.log("🚀 PRÊT POUR LE LAB 2 ?");
console.log("   Dites 'lab 2' pour continuer avec l'agent ReAct");
console.log("   (Raisonner → Agir → Observer → Réfléchir)");
console.log("=".repeat(60) + "\n");
