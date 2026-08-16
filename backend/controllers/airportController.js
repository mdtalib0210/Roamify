import Airport from "../models/Airport.js";
import { getDBConnectionStatus } from "../config/db.js";

const SEARCH_FIELDS = [
  "name",
  "Name",
  "airportName",
  "AirportName",
  "airport_name",
  "Airport Name",
  "Airport_Name",
  "airport",
  "Airport",
  "city",
  "cityCode",
  "city_code",
  "City Code",
  "citySearch",
  "city_search",
  "City Search",
  "City",
  "municipality",
  "Municipality",
  "country",
  "countryCode",
  "country_code",
  "Country Code",
  "Country",
  "country_name",
  "Country Name",
  "Country_Name",
  "iata",
  "IATA",
  "iata_code",
  "iataCode",
  "IataCode",
  "IATA Code",
  "IATA_CODE",
  "airport_code",
  "airportCode",
  "Airport Code",
  "Airport_Code",
  "code",
  "Code",
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


const normalizeKey = (key) => key.toLowerCase().replace(/[^a-z0-9]/g, "");

const firstValue = (record, keys) => {
  const normalizedRecord = Object.entries(record).reduce((result, [key, value]) => {
    result[normalizeKey(key)] = value;
    return result;
  }, {});

  for (const key of keys) {
    if (record[key]) return record[key];
    const normalizedValue = normalizedRecord[normalizeKey(key)];
    if (normalizedValue) return normalizedValue;
  }
  return "";
};

const normalizeAirport = (airport) => {
  const code = firstValue(airport, [
    "iata",
    "iata_code",
    "airport_code",
    "code",
    "cityCode",
    "IATA",
    "IATA_CODE",
  ]);
  const name = firstValue(airport, [
    "name",
    "airport_name",
    "airportName",
    "airport",
  ]);
  const city = firstValue(airport, ["city", "municipality"]);
  const country = firstValue(airport, ["country", "country_name"]);

  return {
    id: airport._id,
    code: String(code).toUpperCase(),
    name,
    city,
    country,
    label: [city, country].filter(Boolean).join(", "),
  };
};

const ALIAS_MAP = {
  mumbai: ["bombay", "bom"],
  bombay: ["mumbai", "bom"],
  kolkata: ["calcutta", "ccu"],
  calcutta: ["kolkata", "ccu"],
  chennai: ["madras", "maa"],
  madras: ["chennai", "maa"],
  bengaluru: ["bangalore", "blr"],
  bangalore: ["bengaluru", "blr"],
  delhi: ["new delhi", "del"],
  "new delhi": ["delhi", "del"],
};

const getSearchTerms = (query) => {
  const normalized = query.toLowerCase().trim();
  const terms = [query];

  if (ALIAS_MAP[normalized]) {
    terms.push(...ALIAS_MAP[normalized]);
  }

  for (const [key, aliases] of Object.entries(ALIAS_MAP)) {
    if (normalized.includes(key) && !terms.includes(key)) {
      terms.push(key, ...aliases);
    }
  }

  return Array.from(new Set(terms));
};

const searchAirports = async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    const country = String(req.query.country || "").trim().toLowerCase();
    const limit = Math.min(Number(req.query.limit) || 10, 20);

    if (q.length < 2) {
      return res.status(200).json({
        success: true,
        data: [],
      });
    }

    if (!getDBConnectionStatus()) {
      return res.status(200).json({
        success: true,
        data: [],
      });
    }

    const searchTerms = getSearchTerms(q);
    const regexPattern = "(" + searchTerms.map(escapeRegex).join("|") + ")";
    const regex = new RegExp(regexPattern, "i");

    const airports = await Airport.find({
      $or: SEARCH_FIELDS.map((field) => ({ [field]: regex })),
    })
      .limit(50)
      .lean();

    let results = airports
      .map(normalizeAirport)
      .filter((airport) => airport.code);

    // Prioritize airports matching the user's country
    if (country) {
      results.sort((a, b) => {
        const aMatches = a.country?.toLowerCase().includes(country) || country.includes(a.country?.toLowerCase()) ? 1 : 0;
        const bMatches = b.country?.toLowerCase().includes(country) || country.includes(b.country?.toLowerCase()) ? 1 : 0;
        return bMatches - aMatches;
      });
    }

    results = results.slice(0, limit);

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Airport Search Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to search airports",
    });
  }
};

export { searchAirports };
