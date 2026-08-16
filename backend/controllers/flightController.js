import { getFlights } from "../services/flightService.js";
import { getCache, setCache } from "../config/redis.js";

export const searchFlights = async (req, res) => {
  try {
    const {
      departure_id,
      arrival_id,
      outbound_date,
      return_date,
      next_token,
      adults = 1,
      travel_class = "ECONOMY",
    } = req.query;

    if (!departure_id || !arrival_id || !outbound_date) {
      return res.status(400).json({
        success: false,
        message: "departure_id, arrival_id and outbound_date are required",
      });
    }

    const cacheKey = `flights:${departure_id}:${arrival_id}:${outbound_date}:${adults}:${travel_class}`;

    const cachedFlights = await getCache(cacheKey);

    if (cachedFlights) {
      return res.status(200).json({
        success: true,
        source: "redis-cache",
        data: cachedFlights,
      });
    }

    const flights = await getFlights({
      departure_id,
      arrival_id,
      outbound_date,
      return_date,
      next_token,
      adults,
      travel_class,
    });

    await setCache(cacheKey, flights, 3600);

    res.status(200).json({
      success: true,
      source: "external-api",
      data: flights,
    });
  } catch (error) {
    console.error("Flight Search Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};