import React, { useState } from "react";
import AirportAutocomplete from "../home/AirportAutocomplete";
import "../../styles/home.css";
import "../../styles/lastMinute.css";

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

function LastMinuteHero({ onSearch, isLoading }) {
  const todayStr = getTodayString();
  const [departure, setDeparture] = useState(DEFAULT_DEPARTURE);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);
  const [departureDate, setDepartureDate] = useState(todayStr);

  const [tripType, setTripType] = useState("roundtrip");
  const [returnDate, setReturnDate] = useState(getFutureDateString(7));

  const [travelClass, setTravelClass] = useState("ECONOMY");
  const [adults, setAdults] = useState("1");

  const handleSubmit = (e) => {
    e.preventDefault();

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
    <section className="lm-hero">
      <div className="lm-overlay"></div>
      <div className="container lm-content">
        <span className="hero-badge">
          🔥 LAST MINUTE DEALS
        </span>
        <h1>
          Fly Today.
          <br />
          Save Big Tomorrow.
        </h1>
        <p>
          Discover exclusive last-minute airfare, package deals, and travel tips
          on Roamify. Handpicked offers updated daily for spontaneous travelers.
        </p>

        {/* Floating Search Form */}
        <div className="lm-search-card">
          <div className="trip-tabs">
            <button
              type="button"
              className={tripType === "roundtrip" ? "active" : ""}
              onClick={() => setTripType("roundtrip")}
            >
              Round Trip
            </button>
            <button
              type="button"
              className={tripType === "oneway" ? "active" : ""}
              onClick={() => setTripType("oneway")}
            >
              One Way
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="search-grid"
            style={{
              gridTemplateColumns: tripType === "roundtrip" ? "repeat(5, 1fr)" : "repeat(4, 1fr)"
            }}
          >
            <AirportAutocomplete
              id="departure-airport"
              placeholder="Flying From"
              value={departure}
              onChange={setDeparture}
            />

            <AirportAutocomplete
              id="arrival-airport"
              placeholder="Flying To"
              value={arrival}
              onChange={setArrival}
            />

            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              min={todayStr}
              required
            />

            {tripType === "roundtrip" && (
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={departureDate}
                required
              />
            )}

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Searching..." : "Search Flights"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default LastMinuteHero;