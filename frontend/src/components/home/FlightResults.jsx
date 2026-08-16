import React, { useState } from "react";
import { FaPlane, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useFlights } from "../../context/FlightContext";
import "../../styles/home.css";

/* ── helpers ─────────────────────────────────────── */
const parse24h = (str) => {
  if (!str) return "N/A";
  try {
    const parts = str.split(" ");
    if (parts.length >= 2) {
      const [h, m] = parts[1].split(":");
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }
  } catch (_) { /* fall */ }
  return str;
};

const formatDuration = (mins) => {
  if (!mins) return null;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
};

const getStopLabel = (stops) =>
  stops === 0 ? "Direct" : stops === 1 ? "1 stop" : `${stops} stops`;

/* ── single leg row ──────────────────────────────── */
function LegRow({ leg, fallbackDep, fallbackArr, highlightArr }) {
  if (!leg || leg.length === 0) return null;
  const first = leg[0];
  const last  = leg[leg.length - 1];

  const depTime = parse24h(first.departure_airport?.time || first.departure_time || first.dep_time);
  const arrTime = parse24h(last.arrival_airport?.time   || last.arrival_time   || last.arr_time);
  const depCode = first.departure_airport?.code || first.departure_airport?.id || fallbackDep;
  const arrCode = last.arrival_airport?.code    || last.arrival_airport?.id    || fallbackArr;

  const totalMins   = leg.reduce((s, f) => s + (f.duration?.raw || 0), 0);
  const durationTxt = leg.length === 1
    ? (first.duration?.text || formatDuration(first.duration?.raw))
    : formatDuration(totalMins);

  const stops    = leg.length - 1;
  const isDirect = stops === 0;

  const logo    = first.airline_logo || "https://www.gstatic.com/flights/airline_logos/70px/multi.png";
  const airline = first.airline || "Airline";
  const flightNum = first.flight_number || "";

  return (
    <div className="rl-row">
      {/* Airline badge */}
      <div className="rl-airline">
        <div className="rl-logo-box">
          <img
            src={logo}
            alt={airline}
            className="rl-logo"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://www.gstatic.com/flights/airline_logos/70px/multi.png";
            }}
          />
        </div>
        <div className="rl-airline-text">
          <span className="rl-airline-name">{airline}</span>
          {flightNum && <span className="rl-flight-num">{flightNum}</span>}
        </div>
      </div>

      {/* Timeline */}
      <div className="rl-timeline">
        <div className="rl-dep">
          <span className="rl-time">{depTime}</span>
          <span className="rl-code">{depCode}</span>
        </div>

        <div className="rl-path">
          {durationTxt && <span className="rl-duration">{durationTxt}</span>}
          <div className="rl-track">
            <div className="rl-track-line" />
            <FaPlane className="rl-plane" />
          </div>
          <span className={`rl-stops ${isDirect ? "rl-direct" : "rl-with-stops"}`}>
            {getStopLabel(stops)}
          </span>
        </div>

        <div className="rl-arr">
          <span className="rl-time">{arrTime}</span>
          <span className={`rl-code ${highlightArr ? "rl-code--highlight" : ""}`}>
            {arrCode}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── flight list extractor ────────────────────────── */
function extractFlights(results) {
  const itineraries = results?.data?.data?.itineraries || results?.data?.itineraries;
  return [
    ...(itineraries?.topFlights   || []),
    ...(itineraries?.otherFlights || []),
  ];
}

/* ── flight section (departure OR return column) ─── */
function FlightSection({
  sectionTitle,
  sectionSubtitle,
  allFlights,
  departure_id,
  arrival_id,
  highlightArr,
  selectedFlight,
  onSelect,
  searchPhase,
}) {
  const [visibleCount, setVisibleCount] = useState(10);

  const formatPrice = (price) => {
    if (typeof price === "number") return `₹${price.toLocaleString("en-IN")}`;
    return price || "Unavailable";
  };

  const displayedFlights = allFlights.slice(0, visibleCount);
  const hasMore = allFlights.length > visibleCount;

  return (
    <div className="rt-section">
      <div className="rt-section-header">
        <h3 className="rt-section-title">{sectionTitle}</h3>
        <p className="rt-section-subtitle">{sectionSubtitle}</p>
      </div>

      {allFlights.length === 0 ? (
        <div className="error-container" style={{ background: "#f5f5f5", borderColor: "#ddd", color: "#555" }}>
          <p>No flights found.</p>
        </div>
      ) : (
        <div className="flights-list">
          {displayedFlights.map((flight, index) => {
            /* Build legs */
            const outLeg = [];
            const retLeg = [];
            let hitRet = false;

            if (flight.flights) {
              const arrCode = String(arrival_id).toUpperCase();
              for (const f of flight.flights) {
                const dc = String(f.departure_airport?.code || f.departure_airport?.id || f.departure_code || "").toUpperCase();
                if (dc === arrCode) hitRet = true;
                if (hitRet) retLeg.push(f);
                else outLeg.push(f);
              }
            }

            const finalLeg = outLeg.length > 0 ? outLeg : (flight.flights || []);

            const isSelected = selectedFlight === flight;

            return (
              <div key={index} className={`rl-card ${isSelected ? "rl-card--selected" : ""}`}>
                <div className="rl-legs">
                  <LegRow
                    leg={finalLeg}
                    fallbackDep={departure_id}
                    fallbackArr={arrival_id}
                    highlightArr={highlightArr}
                  />
                </div>

                <div className="rl-price-col">
                  <button className="rl-heart" title="Save"><FaHeart /></button>
                  {flight.price && flight.price !== "unavailable" ? (
                    <span className="rl-price">{formatPrice(flight.price)}</span>
                  ) : (
                    <span className="rl-price-na">Unavailable</span>
                  )}
                  <button
                    className={`rl-select-btn ${isSelected ? "rl-select-btn--selected" : ""}`}
                    onClick={() => onSelect(flight)}
                  >
                    {isSelected ? "✓ Selected" : "Select →"}
                  </button>
                </div>
              </div>
            );
          })}

          {hasMore && (
            <button
              type="button"
              className="see-more-btn"
              onClick={() => setVisibleCount((prev) => prev + 10)}
            >
              See More ({allFlights.length - visibleCount} remaining)
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ── main component ──────────────────────────────── */
function FlightResults({ results, returnResults, isLoading, error, searchParams }) {
  const navigate = useNavigate();
  const [visibleOneWay, setVisibleOneWay] = useState(10);
  const [activeRoundTripTab, setActiveRoundTripTab] = useState("outbound");
  const {
    setSelectedFlight,
    outboundFlight,
    setOutboundFlight,
    returnFlight,
    setReturnFlight,
    searchPhase,
    multiCityResults,
    selectedMultiCityFlights,
    currentLegIndex,
    setCurrentLegIndex,
    selectMultiCityFlight,
  } = useFlights();

  if (isLoading) {
    return (
      <div className="results-section">
        <div className="container">
          <div className="loader-container">
            <div className="spinner" />
            <p>Searching for the best available flights…</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-section">
        <div className="container">
          <div className="error-container">
            <h3>Unable to retrieve flights</h3>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Determine if it's multi-city
  const isMultiCity = searchPhase === "multicity" && multiCityResults;

  if (!results && !isMultiCity) return null;

  const outboundList = results ? extractFlights(results) : [];
  const returnList   = returnResults ? extractFlights(returnResults) : [];
  const isRoundTrip  = searchPhase === "roundtrip" && returnResults;

  const bothSelected = outboundFlight && returnFlight;

  // Multi-City specific lists & selectors
  const mcLegs = searchParams?.legs || [];
  const currentLeg = mcLegs[currentLegIndex];
  const currentLegResults = isMultiCity ? multiCityResults[currentLegIndex] : null;
  const currentLegFlights = currentLegResults ? extractFlights(currentLegResults) : [];

  const allMultiCitySelected = isMultiCity &&
    selectedMultiCityFlights.length === mcLegs.length &&
    selectedMultiCityFlights.every((f) => f !== null);

  const totalMultiCityPrice = isMultiCity
    ? selectedMultiCityFlights.reduce(
        (sum, f) => sum + (typeof f?.price === "number" ? f.price : 0),
        0
      )
    : 0;

  const totalRoundTripPrice = isRoundTrip
    ? (typeof outboundFlight?.price === "number" ? outboundFlight.price : 0) +
      (typeof returnFlight?.price === "number" ? returnFlight.price : 0)
    : 0;

  const handleSelectMultiCityFlight = (flight) => {
    selectMultiCityFlight(flight, currentLegIndex);
    if (currentLegIndex < mcLegs.length - 1) {
      setCurrentLegIndex(currentLegIndex + 1);
    }
  };

  const formatPrice = (price) =>
    typeof price === "number" ? `₹${price.toLocaleString("en-IN")}` : price || "Unavailable";

  return (
    <div className="results-section" id="results-view">
      <div className="container">
        {/* Multi-City Progress Bar */}
        {isMultiCity && mcLegs.length > 0 && (
          <div className="mc-progress-bar">
            {mcLegs.map((leg, idx) => {
              const isSelected = selectedMultiCityFlights[idx];
              const isActive = currentLegIndex === idx;
              return (
                <div
                  key={idx}
                  className={`mc-progress-tab ${isActive ? "active" : ""} ${isSelected ? "completed" : ""}`}
                  onClick={() => setCurrentLegIndex(idx)}
                >
                  <div className="mc-tab-header">
                    <span className="mc-tab-route">
                      {leg.departure_id} → {leg.arrival_id}
                    </span>
                    {isSelected && <span className="mc-tab-check">✓</span>}
                  </div>
                  <div className="mc-tab-body">
                    {isSelected ? (
                      <span className="mc-tab-desc">
                        {isSelected.flights?.[0]?.airline || "Selected"} · {formatPrice(isSelected.price)}
                      </span>
                    ) : (
                      <span className="mc-tab-desc">Choose flight</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Round Trip Progress Bar */}
        {isRoundTrip && (
          <div className="mc-progress-bar">
            <div
              className={`mc-progress-tab ${activeRoundTripTab === "outbound" ? "active" : ""} ${outboundFlight ? "completed" : ""}`}
              onClick={() => setActiveRoundTripTab("outbound")}
            >
              <div className="mc-tab-header">
                <span className="mc-tab-route">
                  ✈ Outbound ({searchParams?.departure_id} → {searchParams?.arrival_id})
                </span>
                {outboundFlight && <span className="mc-tab-check">✓</span>}
              </div>
              <div className="mc-tab-body">
                {outboundFlight ? (
                  <span className="mc-tab-desc">
                    {outboundFlight.flights?.[0]?.airline || "Selected"} · {formatPrice(outboundFlight.price)}
                  </span>
                ) : (
                  <span className="mc-tab-desc">Choose flight</span>
                )}
              </div>
            </div>

            <div
              className={`mc-progress-tab ${activeRoundTripTab === "return" ? "active" : ""} ${returnFlight ? "completed" : ""}`}
              onClick={() => setActiveRoundTripTab("return")}
            >
              <div className="mc-tab-header">
                <span className="mc-tab-route">
                  ↩ Return ({searchParams?.arrival_id} → {searchParams?.departure_id})
                </span>
                {returnFlight && <span className="mc-tab-check">✓</span>}
              </div>
              <div className="mc-tab-body">
                {returnFlight ? (
                  <span className="mc-tab-desc">
                    {returnFlight.flights?.[0]?.airline || "Selected"} · {formatPrice(returnFlight.price)}
                  </span>
                ) : (
                  <span className="mc-tab-desc">Choose flight</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Top summary bar */}
        <div className="results-header">
          {isMultiCity ? (
            <div>
              <h2>
                Choose your preferred flight from {currentLeg?.departure_label?.split(",")[0] || currentLeg?.departure_id} to {currentLeg?.arrival_label?.split(",")[0] || currentLeg?.arrival_id}
              </h2>
              <p>
                <strong>Flight {currentLegIndex + 1} of {mcLegs.length}</strong> · {currentLeg?.outbound_date}
              </p>
            </div>
          ) : isRoundTrip ? (
            <div>
              <h2>
                {activeRoundTripTab === "outbound"
                  ? `Choose your preferred outbound flight from ${searchParams?.departure_label?.split(",")[0] || searchParams?.departure_id} to ${searchParams?.arrival_label?.split(",")[0] || searchParams?.arrival_id}`
                  : `Choose your preferred return flight from ${searchParams?.arrival_label?.split(",")[0] || searchParams?.arrival_id} to ${searchParams?.departure_label?.split(",")[0] || searchParams?.departure_id}`}
              </h2>
              <p>
                <strong>{activeRoundTripTab === "outbound" ? "✈ Outbound Flight" : "↩ Return Flight"}</strong>
                {" · "}{activeRoundTripTab === "outbound" ? searchParams?.outbound_date : searchParams?.return_date}
                {" · "}{searchParams?.adults} {searchParams?.adults === 1 ? "Traveller" : "Travellers"},{" "}
                {searchParams?.travel_class?.toLowerCase()?.replace("_", " ")}
              </p>
            </div>
          ) : (
            <div>
              <h2>Available Flights</h2>
              <p>
                <strong>{searchParams?.departure_label || searchParams?.departure_id}</strong> → <strong>{searchParams?.arrival_label || searchParams?.arrival_id}</strong>
                {" · "}{searchParams?.outbound_date}
                {" · "}{searchParams?.adults} {searchParams?.adults === 1 ? "Traveller" : "Travellers"},{" "}
                {searchParams?.travel_class?.toLowerCase()?.replace("_", " ")}
              </p>
            </div>
          )}
          <span className="results-count">
            {isMultiCity
              ? currentLegFlights.length
              : isRoundTrip
              ? (activeRoundTripTab === "outbound" ? outboundList.length : returnList.length)
              : outboundList.length} flights
          </span>
        </div>

        {/* Proceed to booking when both/all are picked */}
        {bothSelected && !isMultiCity && (
          <div className="rt-proceed-bar" style={{ background: "#e0f2fe", borderColor: "#bae6fd" }}>
            <div className="rt-proceed-info">
              <span style={{ color: "#0369a1", fontWeight: "700" }}>
                ✓ Outbound & Return flights selected
              </span>
              <span style={{ color: "#0f4c81", fontWeight: "bold" }}>
                Total Price: {formatPrice(totalRoundTripPrice)}
              </span>
            </div>
            <button
              className="rt-proceed-btn"
              onClick={() => {
                setSelectedFlight(outboundFlight);
                navigate("/booking");
              }}
            >
              Proceed to Booking →
            </button>
          </div>
        )}

        {allMultiCitySelected && (
          <div className="rt-proceed-bar" style={{ background: "#e0f2fe", borderColor: "#bae6fd" }}>
            <div className="rt-proceed-info">
              <span style={{ color: "#0369a1", fontWeight: "700" }}>
                ✓ All {mcLegs.length} flights selected
              </span>
              <span style={{ color: "#0f4c81", fontWeight: "bold" }}>
                Total Price: {formatPrice(totalMultiCityPrice)}
              </span>
            </div>
            <button
              className="rt-proceed-btn"
              onClick={() => {
                setSelectedFlight({
                  isMultiCity: true,
                  flights: selectedMultiCityFlights,
                  totalPrice: totalMultiCityPrice,
                });
                navigate("/booking");
              }}
            >
              Proceed to Booking →
            </button>
          </div>
        )}

        {/* Results grid */}
        {isMultiCity ? (
          /* Multi-City Leg Results */
          <div className="flights-list">
            {currentLegFlights.length === 0 ? (
              <div className="error-container" style={{ background: "#f5f5f5", borderColor: "#ddd", color: "#555" }}>
                <h3>No flights found</h3>
                <p>Try adjusting your dates or airports for this flight.</p>
              </div>
            ) : (
              <>
                {currentLegFlights.slice(0, visibleOneWay).map((flight, index) => {
                  const outLeg = flight.flights || [];
                  const isSelected = selectedMultiCityFlights[currentLegIndex] === flight;

                  return (
                    <div key={index} className={`rl-card ${isSelected ? "rl-card--selected" : ""}`}>
                      <div className="rl-legs">
                        <LegRow
                          leg={outLeg}
                          fallbackDep={currentLeg.departure_id}
                          fallbackArr={currentLeg.arrival_id}
                          highlightArr={true}
                        />
                      </div>
                      <div className="rl-price-col">
                        <button className="rl-heart" title="Save"><FaHeart /></button>
                        {flight.price && flight.price !== "unavailable" ? (
                          <span className="rl-price">{formatPrice(flight.price)}</span>
                        ) : (
                          <span className="rl-price-na">Unavailable</span>
                        )}
                        <button
                          className={`rl-select-btn ${isSelected ? "rl-select-btn--selected" : ""}`}
                          onClick={() => handleSelectMultiCityFlight(flight)}
                        >
                          {isSelected ? "✓ Selected" : "Select →"}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {currentLegFlights.length > visibleOneWay && (
                  <button
                    type="button"
                    className="see-more-btn"
                    onClick={() => setVisibleOneWay((prev) => prev + 10)}
                  >
                    See More ({currentLegFlights.length - visibleOneWay} remaining)
                  </button>
                )}
              </>
            )}
          </div>
        ) : isRoundTrip ? (
          /* Round Trip: step-by-step progress window */
          <div className="flights-list">
            {((activeRoundTripTab === "outbound" ? outboundList : returnList).length === 0) ? (
              <div className="error-container" style={{ background: "#f5f5f5", borderColor: "#ddd", color: "#555" }}>
                <h3>No flights found</h3>
                <p>Try adjusting your dates or airports for this flight.</p>
              </div>
            ) : (
              <>
                {(activeRoundTripTab === "outbound" ? outboundList : returnList).slice(0, visibleOneWay).map((flight, index) => {
                  const outLeg = [];
                  const retLeg = [];
                  let hitRet = false;

                  const targetArr = activeRoundTripTab === "outbound" ? searchParams?.arrival_id : searchParams?.departure_id;

                  if (flight.flights) {
                    const arrCode = String(targetArr).toUpperCase();
                    for (const f of flight.flights) {
                      const dc = String(f.departure_airport?.code || f.departure_airport?.id || f.departure_code || "").toUpperCase();
                      if (dc === arrCode) hitRet = true;
                      if (hitRet) retLeg.push(f);
                      else outLeg.push(f);
                    }
                  }

                  const finalLeg = outLeg.length > 0 ? outLeg : (flight.flights || []);
                  const currentSelected = activeRoundTripTab === "outbound" ? outboundFlight : returnFlight;
                  const isSelected = currentSelected === flight;

                  return (
                    <div key={index} className={`rl-card ${isSelected ? "rl-card--selected" : ""}`}>
                      <div className="rl-legs">
                        <LegRow
                          leg={finalLeg}
                          fallbackDep={activeRoundTripTab === "outbound" ? searchParams?.departure_id : searchParams?.arrival_id}
                          fallbackArr={activeRoundTripTab === "outbound" ? searchParams?.arrival_id : searchParams?.departure_id}
                          highlightArr={true}
                        />
                      </div>
                      <div className="rl-price-col">
                        <button className="rl-heart" title="Save"><FaHeart /></button>
                        {flight.price && flight.price !== "unavailable" ? (
                          <span className="rl-price">{formatPrice(flight.price)}</span>
                        ) : (
                          <span className="rl-price-na">Unavailable</span>
                        )}
                        <button
                          className={`rl-select-btn ${isSelected ? "rl-select-btn--selected" : ""}`}
                          onClick={() => {
                            if (activeRoundTripTab === "outbound") {
                              setOutboundFlight(flight);
                              setActiveRoundTripTab("return");
                            } else {
                              setReturnFlight(flight);
                            }
                          }}
                        >
                          {isSelected ? "✓ Selected" : "Select →"}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {(activeRoundTripTab === "outbound" ? outboundList : returnList).length > visibleOneWay && (
                  <button
                    type="button"
                    className="see-more-btn"
                    onClick={() => setVisibleOneWay((prev) => prev + 10)}
                  >
                    See More ({(activeRoundTripTab === "outbound" ? outboundList : returnList).length - visibleOneWay} remaining)
                  </button>
                )}
              </>
            )}
          </div>
        ) : (
          /* One-way: single list */
          <div className="flights-list">
            {outboundList.length === 0 ? (
              <div className="error-container" style={{ background: "#f5f5f5", borderColor: "#ddd", color: "#555" }}>
                <h3>No flights found</h3>
                <p>Try adjusting your dates or airports.</p>
              </div>
            ) : (
              <>
                {outboundList.slice(0, visibleOneWay).map((flight, index) => {
                  const outLeg = [];
                  const retLeg = [];
                  let hitRet = false;

                  if (flight.flights) {
                    const arrCode = String(searchParams?.arrival_id).toUpperCase();
                    for (const f of flight.flights) {
                      const dc = String(f.departure_airport?.code || f.departure_airport?.id || f.departure_code || "").toUpperCase();
                      if (dc === arrCode) hitRet = true;
                      if (hitRet) retLeg.push(f);
                      else outLeg.push(f);
                    }
                  }

                  const finalLeg = outLeg.length > 0 ? outLeg : (flight.flights || []);

                  return (
                    <div key={index} className="rl-card">
                      <div className="rl-legs">
                        <LegRow
                          leg={finalLeg}
                          fallbackDep={searchParams?.departure_id}
                          fallbackArr={searchParams?.arrival_id}
                          highlightArr={true}
                        />
                      </div>
                      <div className="rl-price-col">
                        <button className="rl-heart" title="Save"><FaHeart /></button>
                        {flight.price && flight.price !== "unavailable" ? (
                          <span className="rl-price">{formatPrice(flight.price)}</span>
                        ) : (
                          <span className="rl-price-na">Unavailable</span>
                        )}
                        <button
                          className="rl-select-btn"
                          onClick={() => {
                            setSelectedFlight(flight);
                            navigate("/booking");
                          }}
                        >
                          Select →
                        </button>
                      </div>
                    </div>
                  );
                })}

                {outboundList.length > visibleOneWay && (
                  <button
                    type="button"
                    className="see-more-btn"
                    onClick={() => setVisibleOneWay((prev) => prev + 10)}
                  >
                    See More ({outboundList.length - visibleOneWay} remaining)
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default FlightResults;
