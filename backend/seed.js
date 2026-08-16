import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/roamify";

// Tera existing Blog Schema
const blogSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  desc: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: String, required: true }
});

const Blog = mongoose.model('Blog', blogSchema);

const newBlogs = [
  {
    slug: "explore-usa-destinations",
    title: "Fly Across the USA — Coast to Coast",
    category: "Destinations",
    desc: "From the neon pulse of Las Vegas to the tropical shores of Hawaii, explore the top US cities for your next adventure.",
    content: "<h2>Editor's Top Picks</h2><p><strong>New York City:</strong> The city that never sleeps — three major airports, world-class culture, iconic skyline, and flights arriving from virtually every domestic hub in the country.</p><p><strong>Los Angeles:</strong> Hollywood, beaches, and year-round sunshine. LAX is one of the world's busiest airports with exceptional connectivity.</p><p><strong>Miami:</strong> Art Deco architecture, Caribbean-blue waters, and a culinary scene that stretches from Little Havana to South Beach.</p><p><strong>Las Vegas:</strong> The entertainment capital of the world draws tens of millions of visitors a year — and fierce airline competition keeps fares consistently low.</p><h2>When to Visit Hawaii</h2><p>The ultimate domestic long-haul. The best time to visit is Apr–May for the lowest fares, warm & dry weather. Avoid Dec–Jan as it has peak prices and is crowded.</p><h2>USA Travel FAQs</h2><p><strong>Do I need a passport to fly within the USA?</strong> No passport is needed for domestic US travel. However, since May 2025, you need a REAL ID-compliant state ID or driver's license to board domestic flights.</p><p><strong>How far in advance should I book domestic US flights?</strong> For most domestic US routes, the optimal booking window is 3–6 weeks before departure.</p>",
    date: "July 16, 2026"
  },
  {
    slug: "europe-city-breaks",
    title: "Europe — A Continent of Cities Waiting for You",
    category: "International",
    desc: "From the boulevards of Paris to the canals of Amsterdam, the ancient ruins of Rome to the vibrant nightlife of Barcelona.",
    content: "<h2>Top European Destinations</h2><p><strong>London, UK:</strong> The global city — art, theatre, history, and a world-class food scene.</p><p><strong>Paris, France:</strong> The City of Light — the Eiffel Tower, the Louvre, and croissants that actually taste like croissants.</p><p><strong>Barcelona, Spain:</strong> Gaudí's masterpieces, tapas, beachfront boulevards, and the city's infectious energy.</p><p><strong>Rome, Italy:</strong> The Colosseum, Vatican City, trattorias down ancient alleys — the eternal city delivers.</p><h2>Best Time to Visit Europe</h2><ul><li><strong>Spring (Apr-Jun):</strong> Ideal weather, blooming parks, fewer crowds than summer. Fares are moderate.</li><li><strong>Summer (Jul-Aug):</strong> Peak season. Transatlantic fares hit their annual highs.</li><li><strong>Fall (Sep-Nov):</strong> The best-value season for Europe with significantly lower prices.</li><li><strong>Winter (Dec-Mar):</strong> January and February are Europe's off-season — the absolute cheapest time to fly.</li></ul><h2>Travel Essentials</h2><p>You need a valid US passport (6 months beyond return). Starting in 2025, you also need ETIAS authorization for Schengen countries. For money, the Euro is used in 20 EU countries, and the British Pound in the UK, though cards are accepted almost everywhere.</p>",
    date: "July 16, 2026"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to database.");

    // Purane saare blogs delete kar do
    await Blog.deleteMany({});
    console.log("Old blogs deleted successfully!");

    // Naye blogs insert kar do
    await Blog.insertMany(newBlogs);
    console.log("New USA and Europe blogs inserted successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

seedDB();
