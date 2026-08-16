import axios from "axios";
import { env } from "../config/env.js";

export const getFlights = async ({
  departure_id,
  arrival_id,
  outbound_date,
  return_date,
  next_token,
  adults,
  travel_class,
}) => {
  try {
    const params = {
      departure_id,
      arrival_id,
      outbound_date,
      travel_class,
      adults,
      currency: "INR",
      language_code: "en-US",
      country_code: "IN",
      search_type: "best",
      show_hidden: 1,
    };

    if (return_date) {
      params.return_date = return_date;
    }

    if (next_token) {
      params.next_token = next_token;
    }

    const response = await axios.get(
      "https://google-flights2.p.rapidapi.com/api/v1/searchFlights",
      {
        params,

        headers: {
          "x-rapidapi-key": env.RAPID_API_KEY,
          "x-rapidapi-host": env.RAPID_API_HOST,
        },
      }
    );


    return response.data;
  } catch (error) {
    console.error(
      "Flight API Error:",
      error.response?.data || error.message
    );

    throw new Error(
      error.response?.data?.message || "Failed to fetch flights"
    );
  }
};