import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const FlightContext = createContext();

export const FlightProvider = ({ children }) => {
  const [flights, setFlights] = useState(null);
  const [returnFlights, setReturnFlights] = useState(null); // for round-trip return results
  const [multiCityResults, setMultiCityResults] = useState(null); // for multi-city search results per leg
  const [selectedMultiCityFlights, setSelectedMultiCityFlights] = useState([]); // selected flight per leg
  const [currentLegIndex, setCurrentLegIndex] = useState(0); // current leg user is choosing
  const [userCountry, setUserCountry] = useState("India");
  const [userCountryCode, setUserCountryCode] = useState("IN");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [outboundFlight, setOutboundFlight] = useState(null);
  const [returnFlight, setReturnFlight] = useState(null);
  const [searchPhase, setSearchPhase] = useState("one-way");

  useEffect(() => {
    const detectUserCountry = async () => {
      try {
        const response = await axios.get("https://ipapi.co/json/", { timeout: 3500 });
        if (response.data?.country_name) {
          setUserCountry(response.data.country_name);
          if (response.data.country_code) {
            setUserCountryCode(response.data.country_code);
          }
        }
      } catch (err) {
        try {
          const fbRes = await axios.get("https://ipwho.is/", { timeout: 3500 });
          if (fbRes.data?.country) {
            setUserCountry(fbRes.data.country);
            if (fbRes.data.country_code) {
              setUserCountryCode(fbRes.data.country_code);
            }
          }
        } catch (_) {
          // Keep default fallback ("India")
        }
      }
    };

    detectUserCountry();
  }, []);

  const searchFlights = async (params) => {
    setIsLoading(true);
    setError(null);
    setFlights(null);
    setReturnFlights(null);
    setMultiCityResults(null);
    setSelectedMultiCityFlights([]);
    setCurrentLegIndex(0);
    setOutboundFlight(null);
    setReturnFlight(null);
    setSelectedFlight(null);
    setSearchParams(params);

    if (params.trip_type === "multicity") {
      setSearchPhase("multicity");
      try {
        const requests = params.legs.map((leg) =>
          axios.get("http://localhost:5001/api/flights/search", {
            params: {
              departure_id: leg.departure_id,
              arrival_id: leg.arrival_id,
              outbound_date: leg.outbound_date,
              travel_class: params.travel_class,
              adults: params.adults,
            },
          })
        );
        const responses = await Promise.all(requests);
        const results = responses.map((res) =>
          res.data?.success ? res.data : { success: false, data: [] }
        );
        setMultiCityResults(results);
        setSelectedMultiCityFlights(new Array(params.legs.length).fill(null));
        setCurrentLegIndex(0);

        setTimeout(() => {
          document.getElementById("results-view")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } catch (err) {
        console.error("Multi-City Flight Search Error:", err);
        const errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
        setError(errMsg);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    const isRoundTrip = Boolean(params.return_date);
    setSearchPhase(isRoundTrip ? "roundtrip" : "one-way");

    try {
      const baseQuery = {
        departure_id: params.departure_id,
        arrival_id: params.arrival_id,
        outbound_date: params.outbound_date,
        travel_class: params.travel_class,
        adults: params.adults,
      };

      if (isRoundTrip) {
        // Fire both outbound and return searches in parallel
        const [outRes, retRes] = await Promise.all([
          axios.get("http://localhost:5001/api/flights/search", {
            params: { ...baseQuery, return_date: "" },
          }),
          axios.get("http://localhost:5001/api/flights/search", {
            params: {
              departure_id: params.arrival_id,
              arrival_id: params.departure_id,
              outbound_date: params.return_date,
              travel_class: params.travel_class,
              adults: params.adults,
            },
          }),
        ]);

        if (outRes.data?.success) setFlights(outRes.data);
        if (retRes.data?.success) setReturnFlights(retRes.data);

        if (!outRes.data?.success && !retRes.data?.success) {
          setError("Failed to retrieve flight data.");
        }
      } else {
        const response = await axios.get("http://localhost:5001/api/flights/search", {
          params: baseQuery,
        });
        if (response.data?.success) {
          setFlights(response.data);
        } else {
          setError("Failed to retrieve flight data from the server.");
        }
      }

      setTimeout(() => {
        document.getElementById("results-view")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error("Flight Search Error:", err);
      const errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
      setError(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const selectMultiCityFlight = (flight, index) => {
    setSelectedMultiCityFlights((prev) => {
      const next = [...prev];
      next[index] = flight;
      return next;
    });
  };

  const clearSearch = () => {
    setFlights(null);
    setReturnFlights(null);
    setMultiCityResults(null);
    setSelectedMultiCityFlights([]);
    setCurrentLegIndex(0);
    setError(null);
    setSearchParams(null);
    setSelectedFlight(null);
    setOutboundFlight(null);
    setReturnFlight(null);
    setSearchPhase("one-way");
  };

  return (
    <FlightContext.Provider
      value={{
        flights,
        returnFlights,
        multiCityResults,
        selectedMultiCityFlights,
        currentLegIndex,
        setCurrentLegIndex,
        selectMultiCityFlight,
        isLoading,
        error,
        searchParams,
        searchFlights,
        clearSearch,
        selectedFlight,
        setSelectedFlight,
        outboundFlight,
        setOutboundFlight,
        returnFlight,
        setReturnFlight,
        searchPhase,
        setSearchPhase,
        userCountry,
        setUserCountry,
        userCountryCode,
        setUserCountryCode,
      }}
    >
      {children}
    </FlightContext.Provider>
  );
};

export const useFlights = () => {
  const context = useContext(FlightContext);
  if (!context) {
    throw new Error("useFlights must be used within a FlightProvider");
  }
  return context;
};
