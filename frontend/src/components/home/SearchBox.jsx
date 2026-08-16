import React, { useState, useEffect } from "react";
import "../../styles/home.css";
import AirportAutocomplete from "./AirportAutocomplete";
import { useFlights } from "../../context/FlightContext";

const DEFAULT_DEPARTURE = {
  code: "DEL",
  city: "Delhi",
  country: "India",
  name: "Indira Gandhi International Airport",
  label: "Delhi, India",
};

const DEFAULT_ARRIVAL = {
  code: "BOM",
  city: "Mumbai",
  country: "India",
  name: "Chhatrapati Shivaji Maharaj International Airport",
  label: "Mumbai, India",
};

const COUNTRY_AIRPORTS = {
  US: { code: "JFK", city: "New York", country: "United States", name: "John F. Kennedy International Airport", label: "New York, United States" },
  GB: { code: "LHR", city: "London", country: "United Kingdom", name: "London Heathrow Airport", label: "London, United Kingdom" },
  CA: { code: "YYZ", city: "Toronto", country: "Canada", name: "Toronto Pearson International Airport", label: "Toronto, Canada" },
  AU: { code: "SYD", city: "Sydney", country: "Australia", name: "Sydney Airport", label: "Sydney, Australia" },
  AE: { code: "DXB", city: "Dubai", country: "United Arab Emirates", name: "Dubai International Airport", label: "Dubai, United Arab Emirates" },
  IN: DEFAULT_DEPARTURE,
};

const getTodayString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const getFutureDateString = (daysAhead) => {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

function SearchBox({ onSearch, isLoading, defaultTripType = "roundtrip" }) {
  const { userCountryCode } = useFlights();
  const todayStr = getTodayString();
  const [departure, setDeparture] = useState(DEFAULT_DEPARTURE);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);

  useEffect(() => {
    if (userCountryCode && COUNTRY_AIRPORTS[userCountryCode]) {
      setDeparture(COUNTRY_AIRPORTS[userCountryCode]);
    }
  }, [userCountryCode]);
  const [departureDate, setDepartureDate] = useState(todayStr);

  const [tripType, setTripType] = useState(defaultTripType);
  const [returnDate, setReturnDate] = useState(getFutureDateString(7));

  const [travelClass, setTravelClass] = useState("ECONOMY");
  const [adults, setAdults] = useState("1");

  const [legs, setLegs] = useState([
    { departure: DEFAULT_DEPARTURE, arrival: DEFAULT_ARRIVAL, date: todayStr },
    {
      departure: DEFAULT_ARRIVAL,
      arrival: {
        code: "BLR",
        city: "Bengaluru",
        country: "India",
        name: "Kempegowda International Airport",
        label: "Bengaluru, India",
      },
      date: getFutureDateString(2),
    },
  ]);

  const handleLegChange = (index, field, value) => {
    setLegs((prevLegs) => {
      const updated = [...prevLegs];
      updated[index] = { ...updated[index], [field]: value };

      // Auto-populate departure of the next leg with the arrival of this leg
      if (field === "arrival" && index < updated.length - 1) {
        updated[index + 1] = { ...updated[index + 1], departure: value };
      }
      return updated;
    });
  };

  const addLeg = () => {
    if (legs.length >= 4) return;
    const lastLeg = legs[legs.length - 1];
    setLegs((prevLegs) => [
      ...prevLegs,
      {
        departure: lastLeg.arrival,
        arrival: { code: "", city: "", country: "", name: "", label: "" },
        date: lastLeg.date,
      },
    ]);
  };

  const removeLeg = (index) => {
    if (legs.length <= 2) return;
    setLegs((prevLegs) => prevLegs.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (tripType === "multicity") {
      for (let i = 0; i < legs.length; i++) {
        const leg = legs[i];
        if (!leg.departure?.code || !leg.arrival?.code || !leg.date) {
          alert(`Please select departure, arrival and date fields for Flight ${i + 1}.`);
          return;
        }
      }
      onSearch({
        trip_type: "multicity",
        legs: legs.map((leg) => ({
          departure_id: leg.departure.code,
          arrival_id: leg.arrival.code,
          departure_label: leg.departure.label || leg.departure.name,
          arrival_label: leg.arrival.label || leg.arrival.name,
          outbound_date: leg.date,
        })),
        travel_class: travelClass,
        adults: parseInt(adults, 10),
      });
      return;
    }

    if (!departure?.code || !arrival?.code || !departureDate) {
      alert("Please select departure, arrival and date fields.");
      return;
    }

    onSearch({
      departure_id: departure.code,
      arrival_id: arrival.code,
      departure_label: departure.label || departure.name,
      arrival_label: arrival.label || arrival.name,
      outbound_date: departureDate,
      return_date: tripType === "roundtrip" ? returnDate : "",
      trip_type: tripType,
      travel_class: travelClass,
      adults: parseInt(adults, 10),
    });
  };

  return (
    <section className="search-section">
      <div className="container">
        <form
          onSubmit={handleSubmit}
          className={`search-card ${tripType === "multicity" ? "search-card--multicity" : ""}`}
        >
          {/* Top Bar: Trip Toggles & Global Selectors */}
          <div className="search-top-bar">
            <div className="trip-toggle">
              <button
                type="button"
                className={tripType === "oneway" ? "active" : ""}
                onClick={() => setTripType("oneway")}
              >
                One Way
              </button>

              <button
                type="button"
                className={tripType === "roundtrip" ? "active" : ""}
                onClick={() => setTripType("roundtrip")}
              >
                Round Trip
              </button>

              <button
                type="button"
                className={tripType === "multicity" ? "active" : ""}
                onClick={() => setTripType("multicity")}
              >
                Multi City
              </button>
            </div>

            <div className="search-global-selectors">
              <div className="search-field font-travellers">
                <label>Class</label>
                <select
                  value={travelClass}
                  onChange={(e) => setTravelClass(e.target.value)}
                >
                  <option value="ECONOMY">Economy</option>
                  <option value="PREMIUM_ECONOMY">Premium Economy</option>
                  <option value="BUSINESS">Business</option>
                  <option value="FIRST">First</option>
                </select>
              </div>

              <div className="search-field font-travellers">
                <label>Travellers</label>
                <select
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                >
                  <option value="1">1 Traveller</option>
                  <option value="2">2 Travellers</option>
                  <option value="3">3 Travellers</option>
                  <option value="4">4 Travellers</option>
                  <option value="5">5 Travellers</option>
                </select>
              </div>
            </div>
          </div>

          {tripType === "multicity" ? (
            /* Multi-City Inputs */
            <div className="multicity-container">
              {legs.map((leg, idx) => (
                <div key={idx} className="multicity-row">
                  <div className="leg-badge">Flight {idx + 1}</div>

                  <div className="multicity-inputs">
                    <AirportAutocomplete
                      id={`departure-airport-${idx}`}
                      label="From"
                      placeholder="Search city, country or airport"
                      value={leg.departure}
                      onChange={(val) => handleLegChange(idx, "departure", val)}
                    />

                    <AirportAutocomplete
                      id={`arrival-airport-${idx}`}
                      label="To"
                      placeholder="Search city, country or airport"
                      value={leg.arrival}
                      onChange={(val) => handleLegChange(idx, "arrival", val)}
                    />

                    <div className="search-field">
                      <label>Departure</label>
                      <input
                        type="date"
                        value={leg.date}
                        onChange={(e) => handleLegChange(idx, "date", e.target.value)}
                        min={idx > 0 ? legs[idx - 1].date : todayStr}
                        required
                      />
                    </div>

                    {legs.length > 2 ? (
                      <button
                        type="button"
                        className="remove-leg-btn"
                        onClick={() => removeLeg(idx)}
                        title="Remove flight"
                      >
                        ✕
                      </button>
                    ) : (
                      <div className="remove-placeholder" />
                    )}
                  </div>
                </div>
              ))}

              <div className="multicity-actions">
                {legs.length < 4 ? (
                  <button type="button" className="add-leg-btn" onClick={addLeg}>
                    + Add a flight
                  </button>
                ) : (
                  <div />
                )}
                <button
                  type="submit"
                  className="search-btn"
                  disabled={isLoading}
                  style={{ width: "auto", minWidth: "150px" }}
                >
                  {isLoading ? "Searching..." : "Search"}
                </button>
              </div>
            </div>
          ) : (
            /* One-Way / Round-Trip Inputs */
            <div className="single-trip-container">
              <AirportAutocomplete
                id="departure-airport"
                label="From"
                placeholder="Search city, country or airport"
                value={departure}
                onChange={setDeparture}
              />

              <AirportAutocomplete
                id="arrival-airport"
                label="To"
                placeholder="Search city, country or airport"
                value={arrival}
                onChange={setArrival}
              />

              <div className="search-field">
                <label>Departure</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  min={todayStr}
                  required
                />
              </div>

              {tripType === "roundtrip" && (
                <div className="search-field">
                  <label>Return</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={departureDate}
                    required
                  />
                </div>
              )}

              <button
                type="submit"
                className="search-btn"
                disabled={isLoading}
              >
                {isLoading ? "Searching..." : "Search"}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}


export default SearchBox;
