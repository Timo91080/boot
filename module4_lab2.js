import "dotenv/config";

console.log("=".repeat(70));
console.log("--- MODULE 4 - LAB 2 : CONNECTER UNE VRAIE API ---");
console.log("=".repeat(70) + "\n");

// === ÉTAPE 1 : FONCTION AVEC API RÉELLE ===

async function get_weather(city) {
  const API_KEY = process.env.OPENWEATHER_KEY;

  if (!API_KEY) {
    throw new Error("⚠️ OPENWEATHER_KEY manquante dans le fichier .env");
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  try {
    console.log(`🌐 Appel API OpenWeather pour : ${city}`);
    console.log(`📡 URL : ${url.replace(API_KEY, "***KEY***")}\n`);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur API: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    console.log("✅ Réponse API reçue avec succès\n");

    return {
      city: city,
      description: data.weather[0].description,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      country: data.sys.country,
      rawData: data,
    };
  } catch (error) {
    console.error(`❌ Erreur lors de l'appel API: ${error.message}`);
    throw error;
  }
}

// === ÉTAPE 2 : TEST DE LA FONCTION ===

async function runLab2() {
  try {
    console.log("🔑 Vérification de la clé API...");
    if (process.env.OPENWEATHER_KEY) {
      console.log(
        `✅ Clé trouvée : ${process.env.OPENWEATHER_KEY.substring(0, 8)}...\n`
      );
    } else {
      console.error("❌ Clé API OpenWeather non trouvée dans .env");
      process.exit(1);
    }

    // Test avec Paris
    console.log("─".repeat(70));
    console.log("🧪 TEST 1 : Paris");
    console.log("─".repeat(70) + "\n");

    const weatherParis = await get_weather("Paris");

    console.log("📊 RÉSULTAT FORMATÉ :");
    console.log(
      `${weatherParis.description} et ${weatherParis.temperature}°C à ${weatherParis.city}`
    );

    console.log("\n📋 DONNÉES DÉTAILLÉES :");
    console.log(
      `   Ville          : ${weatherParis.city}, ${weatherParis.country}`
    );
    console.log(`   Température    : ${weatherParis.temperature}°C`);
    console.log(`   Ressenti       : ${weatherParis.feelsLike}°C`);
    console.log(`   Humidité       : ${weatherParis.humidity}%`);
    console.log(`   Pression       : ${weatherParis.pressure} hPa`);
    console.log(`   Vent           : ${weatherParis.windSpeed} m/s`);
    console.log(`   Description    : ${weatherParis.description}`);

    // === ÉTAPE 3 : ANALYSE DE LA STRUCTURE JSON ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📐 STRUCTURE JSON DE LA RÉPONSE API");
    console.log("=".repeat(70) + "\n");

    console.log("La réponse d'OpenWeather contient plusieurs sections :\n");

    console.log("1️⃣ COORDONNÉES (coord)");
    console.log(`   → Longitude : ${weatherParis.rawData.coord.lon}`);
    console.log(`   → Latitude  : ${weatherParis.rawData.coord.lat}\n`);

    console.log("2️⃣ MÉTÉO (weather) - Array d'objets");
    console.log(`   → ID          : ${weatherParis.rawData.weather[0].id}`);
    console.log(`   → Main        : ${weatherParis.rawData.weather[0].main}`);
    console.log(
      `   → Description : ${weatherParis.rawData.weather[0].description}`
    );
    console.log(`   → Icon        : ${weatherParis.rawData.weather[0].icon}\n`);

    console.log("3️⃣ TEMPÉRATURES (main)");
    console.log(`   → Température       : ${weatherParis.rawData.main.temp}°C`);
    console.log(
      `   → Ressenti          : ${weatherParis.rawData.main.feels_like}°C`
    );
    console.log(
      `   → Min               : ${weatherParis.rawData.main.temp_min}°C`
    );
    console.log(
      `   → Max               : ${weatherParis.rawData.main.temp_max}°C`
    );
    console.log(
      `   → Pression          : ${weatherParis.rawData.main.pressure} hPa`
    );
    console.log(
      `   → Humidité          : ${weatherParis.rawData.main.humidity}%\n`
    );

    console.log("4️⃣ VENT (wind)");
    console.log(`   → Vitesse     : ${weatherParis.rawData.wind.speed} m/s`);
    if (weatherParis.rawData.wind.deg) {
      console.log(`   → Direction   : ${weatherParis.rawData.wind.deg}°`);
    }
    console.log();

    console.log("5️⃣ SYSTÈME (sys)");
    console.log(`   → Pays        : ${weatherParis.rawData.sys.country}`);
    console.log(
      `   → Lever       : ${new Date(
        weatherParis.rawData.sys.sunrise * 1000
      ).toLocaleTimeString()}`
    );
    console.log(
      `   → Coucher     : ${new Date(
        weatherParis.rawData.sys.sunset * 1000
      ).toLocaleTimeString()}\n`
    );

    console.log("6️⃣ LOCALISATION (name)");
    console.log(`   → Nom         : ${weatherParis.rawData.name}\n`);

    // === ÉTAPE 4 : TESTS SUPPLÉMENTAIRES ===
    console.log("\n" + "=".repeat(70));
    console.log("🧪 TESTS SUPPLÉMENTAIRES");
    console.log("=".repeat(70) + "\n");

    const cities = ["London", "Tokyo", "New York"];

    for (const city of cities) {
      console.log(`\n📍 ${city}:`);
      try {
        const weather = await get_weather(city);
        console.log(`   → ${weather.description} et ${weather.temperature}°C`);
        console.log(`   → Humidité: ${weather.humidity}%`);
        console.log(`   → Vent: ${weather.windSpeed} m/s`);
      } catch (error) {
        console.log(`   → ❌ Erreur: ${error.message}`);
      }

      // Délai pour ne pas surcharger l'API
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    // === ÉTAPE 5 : EXEMPLE DE STRUCTURE JSON ===
    console.log("\n\n" + "=".repeat(70));
    console.log("📄 EXEMPLE DE STRUCTURE JSON COMPLÈTE");
    console.log("=".repeat(70) + "\n");

    console.log("```json");
    console.log(
      JSON.stringify(
        {
          coord: weatherParis.rawData.coord,
          weather: weatherParis.rawData.weather,
          main: weatherParis.rawData.main,
          wind: weatherParis.rawData.wind,
          sys: {
            country: weatherParis.rawData.sys.country,
            sunrise: weatherParis.rawData.sys.sunrise,
            sunset: weatherParis.rawData.sys.sunset,
          },
          name: weatherParis.rawData.name,
        },
        null,
        2
      )
    );
    console.log("```\n");

    // === ÉTAPE 6 : EXPLICATION DE LA STRUCTURE ===
    console.log("=".repeat(70));
    console.log("📚 EXPLICATION DE LA STRUCTURE JSON");
    console.log("=".repeat(70) + "\n");

    console.log("🔹 HIÉRARCHIE DES DONNÉES :\n");
    console.log("data (objet racine)");
    console.log("├── coord (object)         → Coordonnées GPS");
    console.log("│   ├── lon (number)       → Longitude");
    console.log("│   └── lat (number)       → Latitude");
    console.log("│");
    console.log("├── weather (array)        → Conditions météo");
    console.log("│   └── [0] (object)");
    console.log("│       ├── id (number)    → Code condition");
    console.log("│       ├── main (string)  → Catégorie");
    console.log("│       ├── description    → Description détaillée");
    console.log("│       └── icon (string)  → Code icône");
    console.log("│");
    console.log("├── main (object)          → Données principales");
    console.log("│   ├── temp (number)      → Température actuelle");
    console.log("│   ├── feels_like         → Température ressentie");
    console.log("│   ├── temp_min/max       → Min/Max");
    console.log("│   ├── pressure (number)  → Pression atmosphérique");
    console.log("│   └── humidity (number)  → Humidité (%)");
    console.log("│");
    console.log("├── wind (object)          → Informations vent");
    console.log("│   ├── speed (number)     → Vitesse (m/s)");
    console.log("│   └── deg (number)       → Direction (degrés)");
    console.log("│");
    console.log("├── sys (object)           → Système");
    console.log("│   ├── country (string)   → Code pays (FR, GB...)");
    console.log("│   ├── sunrise (number)   → Timestamp lever");
    console.log("│   └── sunset (number)    → Timestamp coucher");
    console.log("│");
    console.log("└── name (string)          → Nom de la ville\n");

    console.log("🔹 ACCÈS AUX DONNÉES :\n");
    console.log("• Température       : data.main.temp");
    console.log("• Description       : data.weather[0].description");
    console.log("• Humidité          : data.main.humidity");
    console.log("• Vitesse du vent   : data.wind.speed");
    console.log("• Pays              : data.sys.country\n");

    // === LIVRABLE ===
    console.log("\n" + "=".repeat(70));
    console.log("📦 LIVRABLE LAB 2");
    console.log("=".repeat(70) + "\n");

    console.log("✅ Résultat API réel :");
    console.log(
      `   → "${weatherParis.description} et ${weatherParis.temperature}°C à ${weatherParis.city}"\n`
    );
    console.log("✅ Code source : module4_lab2.js");
    console.log("✅ Structure JSON détaillée et expliquée");
    console.log("✅ Tests avec plusieurs villes (Paris, London, Tokyo, NY)");
    console.log("\n📸 Prends une capture d'écran pour ton rendu\n");

    console.log("🎉 Lab 2 terminé !\n");
  } catch (error) {
    console.error("\n❌ Erreur Lab 2:", error.message);
    console.error("\n💡 Vérifie que:");
    console.error("   • La clé API est correcte dans le .env");
    console.log("   • Tu as une connexion internet");
    console.log("   • La ville existe dans OpenWeather");
  }
}

runLab2();
