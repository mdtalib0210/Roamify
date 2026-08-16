import express from "express";
import { searchAirports } from "../controllers/airportController.js";

const router = express.Router();

router.get("/search", searchAirports);

export default router;
