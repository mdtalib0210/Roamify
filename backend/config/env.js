import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, "../.env");

dotenv.config({ path: envPath });

export const env = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/roamify",
  MONGO_DB_NAME: process.env.MONGO_DB_NAME || "roamify",
  AIRPORT_COLLECTION: process.env.AIRPORT_COLLECTION || "airports",
  RAPID_API_KEY: process.env.RAPID_API_KEY,
  RAPID_API_HOST: process.env.RAPID_API_HOST,
};
