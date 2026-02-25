// Data Intelligence for Saudi Arabian Agriculture
// Built over 20+ years of regional analysis

const regionsData = [
    {
        id: "riyadh",
        name: "Riyadh Region",
        climate: "Arid Desert",
        description: "The heart of Saudi agriculture despite low rainfall. Major focus on date palms, dairy integration, and high-tech greenhouse vegetables using treated water.",
        signaturePlants: ["Date Palm (Khalas)", "Wheat", "Cucumbers"],
        otherPlants: ["Tomatoes", "Eggplant", "Alfalfa"],
        soilType: "Sandy Loam to Calcareous",
        waterSource: "Deep Aquifers, Treated Wastewater",
        expertNote: "Summer temperatures require 40-50% shade netting for any vegetable crops outside of controlled greenhouses."
    },
    {
        id: "qassim",
        name: "Al-Qassim",
        climate: "Continental Desert",
        description: "The 'Food Basket' of Saudi Arabia. Historically famous for vast wheat fields, now globally renowned for massive date palm plantations and orchards.",
        signaturePlants: ["Date Palm (Sukkari)", "Wheat", "Citrus (Lemon, Orange)"],
        otherPlants: ["Grapes", "Pomegranates", "Potatoes"],
        soilType: "Deep Sandy Loam, highly fertile",
        waterSource: "Saq Aquifer",
        expertNote: "The Sukkari date from Qassim is the gold standard. Winter frosts can occasionally threaten young citrus orchards here."
    },
    {
        id: "asir",
        name: "Asir Region",
        climate: "Semi-Arid Highland",
        description: "The exception to Saudi's desert climate. High altitudes (up to 3000m) bring regular rainfall and cool temperatures, allowing ancient terrace farming.",
        signaturePlants: ["Coffee (Khawlani)", "Wheat (Samma)", "Honey Plants (Sidr)"],
        otherPlants: ["Pomegranates", "Almonds", "Barley"],
        soilType: "Rocky, well-draining loams on terraces",
        waterSource: "Rainwater harvesting, springs",
        expertNote: "Terrace maintenance is critical to prevent soil erosion during the heavy summer monsoonal rains."
    },
    {
        id: "eastern",
        name: "Eastern Province",
        climate: "Coastal Desert / Humid",
        description: "Home to the Al-Ahsa Oasis, the largest self-contained oasis in the world. Characterized by high humidity and saline soils.",
        signaturePlants: ["Date Palm (Khalas, Shishi)", "Hassawi Rice", "Limes"],
        otherPlants: ["Tomatoes", "Okra", "Papaya"],
        soilType: "Saline, Sabkha-influenced, clay loam in oasis",
        waterSource: "Artesian wells, modern desalination",
        expertNote: "Hassawi rice requires flood irrigation and intense heat. Soil salinity management using gypsum is an endless battle here."
    },
    {
        id: "tabuk",
        name: "Tabuk",
        climate: "Mediterranean-influenced Desert",
        description: "The kingdom's northern powerhouse. Cool winters and fertile soil have made it a hub for premium fruits, olive oil, and massive floral operations.",
        signaturePlants: ["Olives", "Grapes", "Roses"],
        otherPlants: ["Peaches", "Apricots", "Wheat"],
        soilType: "Sandy, mineral-rich",
        waterSource: "Fossil aquifers",
        expertNote: "Tabuk possesses the perfect chill hours (winter cooling) needed to set fruit on stone fruits and olives successfully."
    },
    {
        id: "jazan",
        name: "Jazan",
        climate: "Tropical / Sub-tropical Coastal",
        description: "A tropical microcosm. High humidity and rich alluvial soils deposited from mountains make it perfect for exotic fruits rarely seen elsewhere in the country.",
        signaturePlants: ["Mango", "Papaya", "Coffee"],
        otherPlants: ["Bananas", "Sorghum", "Jasmin"],
        soilType: "Rich alluvial silt and coastal sands",
        waterSource: "Wadi dams (Wadi Baish), rainfall",
        expertNote: "Fungal diseases thrive in Jazan's coastal humidity; wide plant spacing for airflow is crucial for mango orchards."
    },
    {
        id: "aljouf",
        name: "Al-Jouf",
        climate: "Dry Continental",
        description: "The undisputed Olive Capital of the Middle East. Millions of olive trees have transformed the northern desert landscape.",
        signaturePlants: ["Olives", "Wheat", "Barley"],
        otherPlants: ["Onions", "Potatoes"],
        soilType: "Sandy, deep soils",
        waterSource: "Tawil Aquifer",
        expertNote: "Super-high-density (SHD) olive planting combined with automated mechanical harvesting is the definitive model here."
    },
    {
        id: "madinah",
        name: "Al Madinah",
        climate: "Arid Desert",
        description: "Historically and culturally significant agriculture, heavily focused on prized date varieties mentioned in Islamic heritage.",
        signaturePlants: ["Date Palm (Ajwa, Safawi)", "Mint (Madinah Mint)"],
        otherPlants: ["Tomatoes", "Grapes", "Citrus"],
        soilType: "Volcanic, basaltic soils (Harrah)",
        waterSource: "Wells, ancient qanat systems",
        expertNote: "Madinah mint requires constant moisture; it is usually intercropped under the shade of massive date palm canopies."
    },
    {
        id: "makkah",
        name: "Makkah Region",
        climate: "Arid Coastal / Mountainous",
        description: "Agriculture varies deeply from the hot coastal plains of Jeddah to the cooler mountain retreats of Taif.",
        signaturePlants: ["Taif Roses", "Pomegranate", "Melons"],
        otherPlants: ["Dates", "Grapes", "Fig"],
        soilType: "Sandy coastal, rocky mountainous",
        waterSource: "Desalination, springs in Taif",
        expertNote: "The Taif Rose (Rosa damascena trigintipetala) requires the specific altitude (1800m+) and crisp mornings of Taif to develop its world-famous essential oils."
    },
    {
        id: "hail",
        name: "Ha'il Region",
        climate: "Continental Desert",
        description: "Known for vast circular center-pivot irrigation systems painting green circles across the red sands.",
        signaturePlants: ["Potatoes", "Wheat", "Maize"],
        otherPlants: ["Dates", "Alfalfa"],
        soilType: "Sandy, highly permeable",
        waterSource: "Saq Aquifer",
        expertNote: "Water conservation is critical here. Transitioning from flood to precision center-pivots has saved millions of gallons."
    },
    {
        id: "najran",
        name: "Najran",
        climate: "Hot Desert",
        description: "A fertile wadi stretching into the Empty Quarter, sustaining ancient citrus and palm groves.",
        signaturePlants: ["Citrus", "Dates", "Sorghum"],
        otherPlants: ["Alfalfa", "Tomatoes"],
        soilType: "Alluvial wadi soils",
        waterSource: "Najran Dam, Wadi flows",
        expertNote: "The Najran Dam has revolutionized water security here, but root rot in citrus from overwatering poorly drained soils is common."
    },
    {
        id: "albaha",
        name: "Al-Baha",
        climate: "Semi-Arid Highland",
        description: "Dense mountain terraces known for forests, honey production, and ancient grains. Similar to Asir but with unique local cultivars.",
        signaturePlants: ["Pomegranate", "Almonds", "Grapes"],
        otherPlants: ["Lentils", "Wheat", "Corn"],
        soilType: "Shallow, rocky loams",
        waterSource: "Rainwater, mountain springs",
        expertNote: "Focus is shifting to agritourism. The Al-Baha pomegranates are prized for their deep red color and high antioxidant content."
    },
    {
        id: "northern",
        name: "Northern Borders",
        climate: "Arid Continental",
        description: "Vast grazing lands with emerging pockets of protected agriculture in harsh, windy conditions.",
        signaturePlants: ["Barley (Forage)", "Greenhouse Tomatoes"],
        otherPlants: ["Onions", "Olives"],
        soilType: "Limestone, shallow soils",
        waterSource: "Deep wells",
        expertNote: "Windbreaks (usually Casuarina trees) are mandatory to protect tender crops from scouring sandstorms."
    }
];

const plantsData = [
    {
        id: "date-palm",
        name: "Date Palm",
        scientific: "Phoenix dactylifera",
        emoji: "🌴",
        type: "tree",
        primaryRegions: ["Riyadh", "Qassim", "Eastern", "Madinah"],
        description: "The cornerstone of Saudi agriculture. With over 30 million palms and 300+ varieties, it's deeply tied to food security and heritage. A highly resilient tree that thrives in extreme heat but requires substantial water.",
        waterNeed: "High",
        sunNeed: "Full Sun",
        soilType: "Adaptable, tolerates salinity",
        spacing: "8x8 to 10x10 meters",
        expertTips: "Pollination must be done manually between Feb-April. Watch relentlessly for the Red Palm Weevil."
    },
    {
        id: "wheat",
        name: "Wheat",
        scientific: "Triticum aestivum",
        emoji: "🌾",
        type: "grain",
        primaryRegions: ["Qassim", "Al-Jouf", "Ha'il"],
        description: "Grown via massive center-pivot irrigation systems. Sown in winter and harvested in spring to avoid the brutal summer heat.",
        waterNeed: "Medium-High",
        sunNeed: "Full Sun",
        soilType: "Deep sandy loam",
        spacing: "Drilled rows",
        expertTips: "Plant exclusively in winter (Nov-Dec). Saudi varieties like 'Yecora Rojo' are bred specifically for local conditions."
    },
    {
        id: "olive",
        name: "Olive",
        scientific: "Olea europaea",
        emoji: "🫒",
        type: "tree",
        primaryRegions: ["Al-Jouf", "Tabuk"],
        description: "Millions of trees have been planted in the north. The climate provides the necessary winter chill hours for fruit set, while dry summers limit pests.",
        waterNeed: "Low",
        sunNeed: "Full Sun",
        soilType: "Well-draining, calcareous",
        spacing: "4x1.5m (SHD)",
        expertTips: "Avoid overwatering which causes root rot. Prune to maintain an open canopy for sunlight penetration."
    },
    {
        id: "mango",
        name: "Mango",
        scientific: "Mangifera indica",
        emoji: "🥭",
        type: "fruit",
        primaryRegions: ["Jazan", "Makkah (Coastal)"],
        description: "Thriving in the tropical micro-climates of the south and west coasts. Jazan alone produces tens of thousands of tons of premium varieties like Tommy Atkins and Hindi.",
        waterNeed: "Medium",
        sunNeed: "Full Sun",
        soilType: "Deep, rich alluvial",
        spacing: "10x10 meters",
        expertTips: "Withhold water slightly in winter to stress the tree into profuse flowering. Copper sprays needed in humid Jazan to prevent anthracnose."
    },
    {
        id: "coffee",
        name: "Khawlani Coffee",
        scientific: "Coffea arabica",
        emoji: "☕",
        type: "tree",
        primaryRegions: ["Asir", "Jazan (Mountains)", "Al-Baha"],
        description: "Ancient heritage crop grown on steep mountain terraces 1200-2000m above sea level. Produces a highly prized, low-yield, exceptional quality bean.",
        waterNeed: "Medium",
        sunNeed: "Partial Sun",
        soilType: "Volcanic, rich organic matter",
        spacing: "2.5x2.5 meters",
        expertTips: "Needs shade trees (like Cordia or Acacia) above it. Cannot tolerate frost or extreme heat above 32°C."
    },
    {
        id: "taif-rose",
        name: "Taif Rose",
        scientific: "Rosa damascena",
        emoji: "🌹",
        type: "herb",
        primaryRegions: ["Makkah (Taif)"],
        description: "World-renowned for producing the purest, most expensive rose oil (attar). Needs the crisp, cool altitude of the Sarawat mountains.",
        waterNeed: "Medium",
        sunNeed: "Full sun",
        soilType: "Well-drained mountain loam",
        spacing: "1.5x1.5 meters",
        expertTips: "Prune heavily in late December. Harvest must occur at dawn before the sun evaporates the volatile oils."
    },
    {
        id: "tomato",
        name: "Tomato",
        scientific: "Solanum lycopersicum",
        emoji: "🍅",
        type: "vegetable",
        primaryRegions: ["Riyadh", "Eastern", "Tabuk"],
        description: "A staple crop grown in open fields during winter and in advanced climate-controlled greenhouses year-round in the central regions.",
        waterNeed: "High",
        sunNeed: "Full Sun",
        soilType: "Rich loam",
        spacing: "40-60cm",
        expertTips: "In summer, temperatures cause blossom drop; shading and evaporative cooling in greenhouses are mandatory."
    }
];

const calendarData = [
    // Type: plant, grow, harvest, rest
    { name: "Date Palm", schedule: ["rest", "plant", "plant", "grow", "grow", "grow", "grow", "harvest", "harvest", "harvest", "rest", "rest"] },
    { name: "Wheat (Winter)", schedule: ["grow", "grow", "grow", "harvest", "harvest", "rest", "rest", "rest", "rest", "rest", "plant", "plant"] },
    { name: "Olives", schedule: ["rest", "rest", "grow", "grow", "grow", "grow", "grow", "grow", "harvest", "harvest", "harvest", "rest"] },
    { name: "Mango (Jazan)", schedule: ["grow", "plant", "plant", "grow", "harvest", "harvest", "harvest", "rest", "rest", "rest", "grow", "grow"] },
    { name: "Taif Roses", schedule: ["rest", "grow", "harvest", "harvest", "grow", "grow", "grow", "grow", "grow", "grow", "rest", "rest"] },
    { name: "Greenhouse Tomatoes", schedule: ["harvest", "harvest", "harvest", "harvest", "harvest", "grow", "grow", "plant", "plant", "grow", "harvest", "harvest"] },
    { name: "Open Field Tomatoes", schedule: ["harvest", "harvest", "harvest", "harvest", "rest", "rest", "rest", "rest", "plant", "plant", "grow", "grow"] }
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
