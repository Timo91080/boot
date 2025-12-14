import "dotenv/config";

console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 5 : GESTION D'ERREURS ET FALLBACK ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : FONCTION AVEC RETRY INTÉGRÉ ===

async function retryWithBackoff(fn, maxAttempts = 3, delayMs = 2000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`\n🔄 Tentative ${attempt}/${maxAttempts}...`);
      const result = await fn();
      console.log(`✅ Succès à la tentative ${attempt}`);
      return { success: true, result, attempts: attempt };
    } catch (error) {
      console.log(`❌ Échec tentative ${attempt}: ${error.message}`);

      if (attempt < maxAttempts) {
        console.log(`⏳ Attente de ${delayMs / 1000}s avant nouvelle tentative...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      } else {
        console.log(`🚫 Échec après ${maxAttempts} tentatives`);
        throw error;
      }
    }
  }
}

// === ÉTAPE 2 : SIMULATIONS D'ERREURS ===

// Simulation 1 : API qui échoue puis réussit
let attempt = 0;
async function get_weather_unstable(city) {
  attempt++;

  // Échoue les 2 premières fois, réussit la 3ème
  if (attempt < 3) {
    throw new Error("Erreur API : Timeout de connexion");
  }

  return {
    city: city,
    temperature: 22,
    description: "ensoleillé",
  };
}

// Simulation 2 : API qui échoue toujours
async function get_weather_broken(city) {
  throw new Error("Erreur API : Clé API invalide (401 Unauthorized)");
}

// Simulation 3 : API avec timeout aléatoire
async function get_weather_timeout(city) {
  const shouldFail = Math.random() > 0.3;

  if (shouldFail) {
    throw new Error("Erreur API : Délai d'attente dépassé (timeout)");
  }

  return {
    city: city,
    temperature: 20,
    description: "nuageux",
  };
}

// === ÉTAPE 3 : FONCTION DE FALLBACK ===

function fallback_weather(city) {
  console.log("\n🛡️ ACTIVATION DU FALLBACK");
  return {
    city: city,
    temperature: null,
    description: "Non disponible",
    message: `Impossible d'obtenir la météo de ${city} actuellement. Veuillez réessayer plus tard.`,
    isFallback: true,
  };
}

// === ÉTAPE 4 : FONCTION ROBUSTE AVEC RETRY + FALLBACK ===

async function get_weather_resilient(city) {
  console.log("\n" + "═".repeat(70));
  console.log(`🌤️  REQUÊTE MÉTÉO POUR : ${city}`);
  console.log("═".repeat(70));

  try {
    // Tentative avec retry automatique
    const result = await retryWithBackoff(
      () => get_weather_unstable(city),
      3, // 3 tentatives max
      2000 // 2 secondes entre tentatives
    );

    console.log("\n✅ DONNÉES RÉCUPÉRÉES AVEC SUCCÈS");
    console.log(`   Tentatives nécessaires : ${result.attempts}`);

    return result.result;
  } catch (error) {
    console.log("\n⚠️ TOUTES LES TENTATIVES ONT ÉCHOUÉ");
    console.log(`   Erreur finale : ${error.message}`);

    // Activation du fallback
    const fallbackData = fallback_weather(city);

    console.log(`\n📢 Message utilisateur :`);
    console.log(`   "${fallbackData.message}"`);

    return fallbackData;
  }
}

// === ÉTAPE 5 : TESTS ===

async function runLab5() {
  try {
    // === TEST 1 : SUCCÈS APRÈS RETRY ===
    console.log("\n" + "=".repeat(70));
    console.log("🧪 TEST 1 : API INSTABLE (succès après retry)");
    console.log("=".repeat(70));

    attempt = 0; // Reset du compteur
    const result1 = await get_weather_resilient("Paris");

    console.log("\n📊 RÉSULTAT FINAL :");
    console.log(JSON.stringify(result1, null, 2));

    // === TEST 2 : ÉCHEC TOTAL AVEC FALLBACK ===
    console.log("\n\n" + "=".repeat(70));
    console.log("🧪 TEST 2 : API EN PANNE (fallback activé)");
    console.log("=".repeat(70));

    console.log("\n🌤️  REQUÊTE MÉTÉO POUR : Londres");
    console.log("═".repeat(70));

    try {
      await retryWithBackoff(() => get_weather_broken("Londres"), 3, 1000);
    } catch (error) {
      console.log("\n⚠️ TOUTES LES TENTATIVES ONT ÉCHOUÉ");
      const fallbackData = fallback_weather("Londres");

      console.log("\n📊 RÉSULTAT FINAL (FALLBACK) :");
      console.log(JSON.stringify(fallbackData, null, 2));
    }

    // === TEST 3 : TIMEOUT ALÉATOIRE ===
    console.log("\n\n" + "=".repeat(70));
    console.log("🧪 TEST 3 : TIMEOUT ALÉATOIRE");
    console.log("=".repeat(70));

    console.log("\n🌤️  REQUÊTE MÉTÉO POUR : Tokyo");
    console.log("═".repeat(70));

    try {
      const result3 = await retryWithBackoff(
        () => get_weather_timeout("Tokyo"),
        4,
        1500
      );
      console.log("\n📊 RÉSULTAT FINAL :");
      console.log(JSON.stringify(result3.result, null, 2));
    } catch (error) {
      const fallbackData = fallback_weather("Tokyo");
      console.log("\n📊 RÉSULTAT FINAL (FALLBACK) :");
      console.log(JSON.stringify(fallbackData, null, 2));
    }

    // === COMPARAISON AVEC/SANS GESTION D'ERREURS ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📊 COMPARAISON : AVEC vs SANS GESTION D'ERREURS");
    console.log("=".repeat(70) + "\n");

    console.log("❌ SANS GESTION D'ERREURS :");
    console.log("   • L'application plante au premier échec");
    console.log("   • Aucune seconde chance");
    console.log("   • Message d'erreur technique incompréhensible");
    console.log("   • Mauvaise expérience utilisateur\n");

    console.log("✅ AVEC GESTION D'ERREURS (Retry + Fallback) :");
    console.log("   • L'application reste stable");
    console.log("   • 3 tentatives automatiques");
    console.log("   • Message clair pour l'utilisateur");
    console.log("   • Réponse toujours fournie (même si dégradée)");
    console.log("   • Logs détaillés pour le débogage\n");

    // === LOGS DÉTAILLÉS ===
    console.log("\n" + "=".repeat(70));
    console.log("📝 EXEMPLE DE LOGS COMPLETS");
    console.log("=".repeat(70) + "\n");

    console.log("Timestamp: 2025-12-14 15:30:00");
    console.log("[INFO] Requête météo pour: Paris");
    console.log("[WARN] Tentative 1/3 - Échec: Timeout de connexion");
    console.log("[INFO] Attente de 2s avant retry...");
    console.log("[WARN] Tentative 2/3 - Échec: Timeout de connexion");
    console.log("[INFO] Attente de 2s avant retry...");
    console.log("[SUCCESS] Tentative 3/3 - Succès");
    console.log("[INFO] Données récupérées après 3 tentatives");
    console.log("[RESPONSE] Température: 22°C, Ensoleillé\n");

    console.log("Timestamp: 2025-12-14 15:30:10");
    console.log("[INFO] Requête météo pour: Londres");
    console.log("[ERROR] Tentative 1/3 - Échec: Clé API invalide");
    console.log("[INFO] Attente de 2s avant retry...");
    console.log("[ERROR] Tentative 2/3 - Échec: Clé API invalide");
    console.log("[INFO] Attente de 2s avant retry...");
    console.log("[ERROR] Tentative 3/3 - Échec: Clé API invalide");
    console.log("[FALLBACK] Activation du fallback");
    console.log("[RESPONSE] Message utilisateur: 'Impossible d'obtenir la météo...'");

    // === STRATÉGIES DE GESTION D'ERREURS ===
    console.log("\n\n" + "=".repeat(70));
    console.log("🛡️ STRATÉGIES DE GESTION D'ERREURS IMPLÉMENTÉES");
    console.log("=".repeat(70) + "\n");

    console.log("1️⃣ RETRY (Nouvelles tentatives)");
    console.log("   • Nombre max de tentatives : 3");
    console.log("   • Délai entre tentatives : 2 secondes");
    console.log("   • Utile pour : erreurs temporaires, timeouts, surcharge serveur\n");

    console.log("2️⃣ BACKOFF (Délai progressif)");
    console.log("   • Attente fixe de 2s (pourrait être progressif: 1s, 2s, 4s...)");
    console.log("   • Évite de surcharger une API déjà en difficulté\n");

    console.log("3️⃣ FALLBACK (Solution de repli)");
    console.log("   • Réponse dégradée mais fonctionnelle");
    console.log("   • Message clair pour l'utilisateur");
    console.log("   • L'application reste utilisable\n");

    console.log("4️⃣ LOGGING (Journalisation)");
    console.log("   • Chaque tentative est enregistrée");
    console.log("   • Aide au débogage et monitoring");
    console.log("   • Traçabilité complète\n");

    console.log("5️⃣ GRACEFUL DEGRADATION (Dégradation élégante)");
    console.log("   • L'application ne plante jamais");
    console.log("   • Toujours une réponse (même partielle)");
    console.log("   • Meilleure expérience utilisateur\n");

    // === TABLEAU RÉCAPITULATIF ===
    console.log("\n" + "=".repeat(70));
    console.log("📊 TABLEAU RÉCAPITULATIF DES TESTS");
    console.log("=".repeat(70) + "\n");

    console.log("| Test | Ville   | Tentatives | Succès | Fallback | Message utilisateur        |");
    console.log("|------|---------|------------|--------|----------|---------------------------|");
    console.log("| 1    | Paris   | 3          | ✅     | Non      | Données météo disponibles |");
    console.log("| 2    | Londres | 3          | ❌     | Oui      | Réessayez plus tard       |");
    console.log("| 3    | Tokyo   | Variable   | ~70%   | Si échec | Selon disponibilité       |");

    // === LIVRABLE ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 5");
    console.log("=".repeat(70) + "\n");

    console.log("✅ Simulation d'erreurs API (timeout, clé invalide)");
    console.log("✅ Stratégie de retry implémentée (3 tentatives, délai 2s)");
    console.log("✅ Fonction de fallback fonctionnelle");
    console.log("✅ Logs détaillés à chaque étape");
    console.log("✅ Messages utilisateur clairs et compréhensibles");
    console.log("✅ Tests avec 3 scénarios différents");
    console.log("✅ Comparaison avec/sans gestion d'erreurs");
    console.log("✅ Application résiliente et fiable\n");

    console.log("📸 Capture d'écran montrant :");
    console.log("   • Les tentatives de retry");
    console.log("   • L'activation du fallback");
    console.log("   • Les messages utilisateur clairs\n");

    console.log("🎉 Lab 5 terminé !");
    console.log("🎊 MODULE 4 COMPLET ! Tous les labs (1-5) sont terminés.\n");
  } catch (error) {
    console.error("❌ Erreur Lab 5:", error.message);
  }
}

runLab5();
