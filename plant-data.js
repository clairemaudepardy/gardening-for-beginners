// JS/plant-data.js

/*
  Plant care information sources:
  - Oklahoma State University Extension — Basic Plant Care
    https://extension.okstate.edu/fact-sheets/basic-plant-care-understanding-your-plants-needs.html

  - NC State Extension — Home Vegetable Gardening Guide
    https://content.ces.ncsu.edu/home-vegetable-gardening-a-quick-reference-guide

  - The Old Farmer’s Almanac — Vegetable Gardening for Beginners
    https://www.almanac.com/vegetable-gardening-for-beginners

  - Descriptions were paraphrased and adapted for beginner-friendly use
  in the Gardening for Beginners project.
*/

const PLANTS = [

  // === FLOWERS === //
  {
    id: "marigolds",
    name: "Marigolds",
    category: "flower",
    image: "images/marigolds.png",
    description: "Bright, beginner-friendly flowers that love sunlight.",
    watering: "Water 2–3 times per week.",
    sunlight: "Full sun (6+ hours).",
    lifespan: "Annual.",
    soil: "Well-draining soil."
  },

  {
    id: "tulips",
    name: "Tulips",
    category: "flower",
    image: "images/tulips.png",
    description: "Spring blooms planted from bulbs.",
    watering: "Water lightly after planting.",
    sunlight: "Full sun.",
    lifespan: "Perennial (blooms yearly).",
    soil: "Cool, well-drained soil."
  },

  {
    id: "petunias",
    name: "Petunias",
    category: "flower",
    image: "images/petunias.png",
    description: "Beautiful trailing flowers great for pots.",
    watering: "Water every 2–3 days.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Light, well-draining soil."
  },

  {
    id: "zinnias",
    name: "Zinnias",
    category: "flower",
    image: "images/zinnias.png",
    description: "Colorful blooms that grow well in heat.",
    watering: "Water when top soil is dry.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Rich, well-draining soil."
  },

  {
    id: "nasturtiums",
    name: "Nasturtiums",
    category: "flower",
    image: "images/nasturtiums.png",
    description: "Easy edible flowers that thrive in poor soil.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Poor to average soil."
  },

  {
    id: "daffodils",
    name: "Daffodils",
    category: "flower",
    image: "images/daffodils.png",
    description: "Classic spring bulbs that return every year.",
    watering: "Water weekly during growth.",
    sunlight: "Full sun.",
    lifespan: "Perennial.",
    soil: "Well-drained soil."
  },

  {
    id: "sunflowers",
    name: "Sunflowers",
    category: "flower",
    image: "images/sunflowers.png",
    description: "Tall, hardy flowers that grow easily from seed.",
    watering: "Water deeply once a week.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, fertile soil."
  },

  {
    id: "cosmos",
    name: "Cosmos",
    category: "flower",
    image: "images/cosmos.png",
    description: "Delicate, feathery flowers that are low-maintenance.",
    watering: "Water lightly twice per week.",
    sunlight: "Full sun to partial shade.",
    lifespan: "Annual.",
    soil: "Average soil; not too rich."
  },

  {
    id: "pansies",
    name: "Pansies",
    category: "flower",
    image: "images/pansies.png",
    description: "Cool-weather flowers with cheerful faces.",
    watering: "Keep soil moist.",
    sunlight: "Full sun to partial shade.",
    lifespan: "Annual/biennial.",
    soil: "Moist, fertile soil."
  },

  {
    id: "geraniums",
    name: "Geraniums",
    category: "flower",
    image: "images/geraniums.png",
    description: "Vibrant flowers great for containers.",
    watering: "Water when top soil dries out.",
    sunlight: "Full sun.",
    lifespan: "Annual (in cold climates).",
    soil: "Rich potting soil."
  },

  {
    id: "blackeyedsusans",
    name: "Black-Eyed Susans",
    category: "flower",
    image: "images/blackeyedsusans.png",
    description: "Hardy wildflower with bright yellow petals.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Perennial.",
    soil: "Average, well-draining soil."
  },

  {
    id: "calendulas",
    name: "Calendulas",
    category: "flower",
    image: "images/calendulas.png",
    description: "Easy, medicinal flowers that bloom all season.",
    watering: "Water 1–2 times weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Moderately fertile soil."
  },

  // === FRUITS === //
  {
    id: "strawberries",
    name: "Strawberries",
    category: "fruit",
    image: "images/strawberries.png",
    description: "A sweet red berry that grows well in containers.",
    watering: "Keep soil consistently moist.",
    sunlight: "Full sun.",
    lifespan: "Perennial (often grown as annual).",
    soil: "Rich, well-draining soil."
  },

  {
    id: "blueberries",
    name: "Blueberries",
    category: "fruit",
    image: "images/blueberries.png",
    description: "A nutrient-rich berry grown on compact bushes.",
    watering: "Water regularly; soil must stay moist.",
    sunlight: "Full sun.",
    lifespan: "Perennial shrub.",
    soil: "Acidic soil (pH 4.5–5.5)."
  },

  {
    id: "raspberries",
    name: "Raspberries",
    category: "fruit",
    image: "images/raspberries.png",
    description: "A soft, tangy berry grown on thorny canes.",
    watering: "Water deeply once or twice per week.",
    sunlight: "Full sun.",
    lifespan: "Perennial.",
    soil: "Well-draining, fertile soil."
  },
  
  {
    id: "blackberries",
    name: "Blackberries",
    category: "fruit",
    image: "images/blackberries.png",
    description: "A juicy dark berry grown on thorny canes.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Perennial.",
    soil: "Rich, well-draining soil."
  },

  {
    id: "apples",
    name: "Apples",
    category: "fruit",
    image: "images/apples.png",
    description: "A classic fruit tree that produces crisp, sweet fruit.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Decades.",
    soil: "Well-draining loamy soil."
  },

  {
    id: "pears",
    name: "Pears",
    category: "fruit",
    image: "images/pears.png",
    description: "A juicy fruit tree similar to apples but softer.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Decades.",
    soil: "Moist, fertile soil."
  },

  {
    id: "peaches",
    name: "Peaches",
    category: "fruit",
    image: "images/peaches.png",
    description: "A sweet stone fruit grown on small trees.",
    watering: "Keep soil moist during fruiting.",
    sunlight: "Full sun.",
    lifespan: "12–15 years.",
    soil: "Sandy, well-draining soil."
  },

  {
    id: "oranges",
    name: "Oranges",
    category: "fruit",
    image: "images/oranges.png",
    description: "A bright citrus fruit grown on evergreen trees.",
    watering: "Water every 1–2 weeks.",
    sunlight: "Full sun.",
    lifespan: "50+ years.",
    soil: "Slightly acidic, well-draining soil."
  },

  {
    id: "grapes",
    name: "Grapes",
    category: "fruit",
    image: "images/grapes.png",
    description: "A climbing vine that produces sweet clusters.",
    watering: "Water deeply once a week.",
    sunlight: "Full sun.",
    lifespan: "30+ years.",
    soil: "Loamy, well-draining soil."
  },

  {
    id: "lemons",
    name: "Lemons",
    category: "fruit",
    image: "images/lemons.png",
    description: "A tart, bright-yellow citrus fruit.",
    watering: "Water when the top inch of soil dries.",
    sunlight: "Full sun.",
    lifespan: "50+ years.",
    soil: "Rich, slightly acidic soil."
  },

  {
    id: "limes",
    name: "Limes",
    category: "fruit",
    image: "images/limes.png",
    description: "A small green citrus fruit used in drinks and cooking.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Decades.",
    soil: "Moist, well-draining soil."
  },

  {
    id: "figs",
    name: "Figs",
    category: "fruit",
    image: "images/figs.png",
    description: "A soft, sweet fruit grown on small ornamental trees.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Decades.",
    soil: "Well-draining soil."
  },

  // === VEGETABLES === //
  {
    id: "tomatoes",
    name: "Tomatoes",
    category: "vegetable",
    image: "images/tomatoes.png",
    description: "Beginner-friendly veggie that grows well in warm weather.",
    watering: "Water 2–3 times per week.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Rich, well-draining soil."
  },

  {
    id: "cucumbers",
    name: "Cucumbers",
    category: "vegetable",
    image: "images/cucumbers.png",
    description: "Fast-growing vines producing crisp cucumbers.",
    watering: "Water deeply 2–3 times weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, fertile soil."
  },

  {
    id: "lettuces",
    name: "Lettuces",
    category: "vegetable",
    image: "images/lettuces.png",
    description: "Cool-season leafy greens perfect for beginners.",
    watering: "Keep soil evenly moist.",
    sunlight: "Partial sun.",
    lifespan: "Annual.",
    soil: "Moist, fertile soil."
  },

  {
    id: "onions",
    name: "Onions",
    category: "vegetable",
    image: "images/onions.png",
    description: "Easy bulbs grown from sets or seeds.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, well-draining soil."
  },

  {
    id: "kales",
    name: "Kales",
    category: "vegetable",
    image: "images/kales.png",
    description: "Cold-hardy leafy greens with a long harvest season.",
    watering: "Water 2x per week.",
    sunlight: "Full sun to partial shade.",
    lifespan: "Annual.",
    soil: "Nutrient-rich soil."
  },

  {
    id: "zucchinis",
    name: "Zucchinis",
    category: "vegetable",
    image: "images/zucchinis.png",
    description: "Fast-growing squash that produces heavily.",
    watering: "Water deeply 1–2 times weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Rich, well-draining soil."
  },

  {
    id: "carrots",
    name: "Carrots",
    category: "vegetable",
    image: "images/carrots.png",
    description: "Crunchy root vegetables grown in loose soil.",
    watering: "Water lightly 2x per week.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, sandy soil."
  },

  {
    id: "radishes",
    name: "Radishes",
    category: "vegetable",
    image: "images/radishes.png",
    description: "One of the fastest-growing veggies.",
    watering: "Water evenly 2–3 times weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, fertile soil."
  },

  {
    id: "greenbeans",
    name: "Green Beans",
    category: "vegetable",
    image: "images/greenbeans.png",
    description: "Easy bush or pole beans with high yields.",
    watering: "Water weekly.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Well-draining soil."
  },

  {
    id: "bellpeppers",
    name: "Bell Peppers",
    category: "vegetable",
    image: "images/bellpeppers.png",
    description: "Colorful peppers grown on compact plants.",
    watering: "Water 2x per week.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Warm, rich soil."
  },

  {
    id: "peas",
    name: "Peas",
    category: "vegetable",
    image: "images/peas.png",
    description: "Cool-season climbing vegetable great for trellises.",
    watering: "Keep soil moist.",
    sunlight: "Full sun to partial shade.",
    lifespan: "Annual.",
    soil: "Moist, fertile soil."
  },

  {
    id: "potatoes",
    name: "Potatoes",
    category: "vegetable",
    image: "images/potatoes.png",
    description: "Root vegetable grown from seed potatoes.",
    watering: "Water weekly, deeply.",
    sunlight: "Full sun.",
    lifespan: "Annual.",
    soil: "Loose, well-draining soil."
  }

];
