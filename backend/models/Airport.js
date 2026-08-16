import mongoose from "mongoose";
import { env } from "../config/env.js";

const airportSchema = new mongoose.Schema(
  {},
  {
    strict: false,
    collection: env.AIRPORT_COLLECTION,
  }
);

export default mongoose.models.Airport || mongoose.model("Airport", airportSchema);
