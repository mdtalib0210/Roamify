import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useFlights } from "../../context/FlightContext";

const API_BASE_URL = "http://localhost:5001";

const formatAirport = (airport) => {
  if (!airport) return "";

  const location = airport.label || [airport.city, airport.country].filter(Boolean).join(", ");
  const name = airport.name ? ` - ${airport.name}` : "";
  return `${location || airport.name || airport.code} (${airport.code})${name}`;
};

function AirportAutocomplete({ id, label, value, onChange, placeholder }) {
  const [inputValue, setInputValue] = useState(formatAirport(value));
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const wrapperRef = useRef(null);
  const { userCountry } = useFlights();

  useEffect(() => {
    if (value) {
      setInputValue(formatAirport(value));
    }
  }, [value]);

  useEffect(() => {
    const handleClickAway = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickAway);
    return () => document.removeEventListener("mousedown", handleClickAway);
  }, []);

  useEffect(() => {
    const query = inputValue.trim();

    if (query.length < 2 || query === formatAirport(value)) {
      setSuggestions([]);
      setIsLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await axios.get(`${API_BASE_URL}/api/airports/search`, {
          params: { q: query, country: userCountry },
          signal: controller.signal,
        });

        setSuggestions(response.data?.data || []);
        setIsOpen(true);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setSuggestions([]);
          setError("Airport search unavailable");
        }
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [inputValue, value]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
    onChange(null);
    setIsOpen(true);
  };

  const handleSelect = (airport) => {
    onChange(airport);
    setInputValue(formatAirport(airport));
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div className="search-field airport-field" ref={wrapperRef}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => suggestions.length > 0 && setIsOpen(true)}
        autoComplete="off"
        required
      />

      {isOpen && (isLoading || error || suggestions.length > 0) && (
        <div className="airport-suggestions" role="listbox">
          {isLoading && <div className="airport-suggestion muted">Searching...</div>}
          {!isLoading && error && <div className="airport-suggestion muted">{error}</div>}
          {!isLoading &&
            !error &&
            suggestions.map((airport) => (
              <button
                type="button"
                className="airport-suggestion"
                key={airport.id || airport.code}
                onClick={() => handleSelect(airport)}
              >
                <span>
                  {airport.label || airport.name}
                  {airport.name && airport.label ? <small>{airport.name}</small> : null}
                </span>
                <strong>{airport.code}</strong>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

export default AirportAutocomplete;
