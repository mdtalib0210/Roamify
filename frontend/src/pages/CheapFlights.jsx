import React, { useState } from "react";
import { useFlights } from "../context/FlightContext";
import AirportAutocomplete from "../components/home/AirportAutocomplete";
import FlightResults from "../components/home/FlightResults";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/cheapFlights.css";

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

function CheapFlights() {
  const { flights, returnFlights, isLoading, error, searchParams, searchFlights } = useFlights();
  const todayStr = getTodayString();

  const [departure, setDeparture] = useState(DEFAULT_DEPARTURE);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);
  const [departureDate, setDepartureDate] = useState(todayStr);

  const [tripType, setTripType] = useState("roundtrip");
  const [returnDate, setReturnDate] = useState(getFutureDateString(7));
  const [travellersOption, setTravellersOption] = useState("1-economy");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!departure?.code || !arrival?.code || !departureDate) {
      alert("Please select departure, arrival and date fields.");
      return;
    }

    if (tripType === "multicity") {
      alert("Multi-city search is not supported yet.");
      return;
    }

    let adults = 1;
    let travelClass = "ECONOMY";
    if (travellersOption === "2-economy") {
      adults = 2;
    } else if (travellersOption === "business") {
      travelClass = "BUSINESS";
    }

    searchFlights({
      departure_id: departure.code,
      arrival_id: arrival.code,
      departure_label: departure.label || departure.name,
      arrival_label: arrival.label || arrival.name,
      outbound_date: departureDate,
      return_date: tripType === "roundtrip" ? returnDate : "",
      trip_type: tripType,
      travel_class: travelClass,
      adults: adults,
    });
  };

  return (
    <div className="cheap-page">
      <Navbar />

      {/* Breadcrumb */}

      <section className="breadcrumb-section">
        <div className="container">
          <span>Home</span>
          <span>/</span>
          <span>Flights</span>
          <span>/</span>
          <strong>Cheap Flights</strong>
        </div>
      </section>

      {/* Hero */}

      <section className="hero-section">

        <div className="container hero-wrapper">

          {/* Left */}

          <div className="hero-left">

            <span className="hero-chip">
              BEST WEBSITE FOR CHEAP FLIGHTS
            </span>

            <h1>
              Cheap flight tickets —
              <br />
              <span>found faster.</span>
            </h1>

            <p>
              Compare fares from hundreds of airlines and book your next trip
              with Roamify. Secure payments, instant confirmation and the best
              deals every day.
            </p>

            <div className="hero-points">

              <div>✔ 500+ Airlines</div>

              <div>✔ Zero Booking Fee</div>

              <div>✔ Instant Ticket</div>

              <div>✔ 24/7 Support</div>

            </div>

          </div>

          {/* Right */}

          <div className="booking-card">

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

              <button
                type="button"
                className={tripType === "multicity" ? "active" : ""}
                onClick={() => setTripType("multicity")}
              >
                Multi City
              </button>

            </div>

            <form onSubmit={handleSubmit}>
              <div className="booking-grid">

                <AirportAutocomplete
                  id="departure-airport"
                  label="FROM"
                  placeholder="Departure City"
                  value={departure}
                  onChange={setDeparture}
                />

                <AirportAutocomplete
                  id="arrival-airport"
                  label="TO"
                  placeholder="Destination"
                  value={arrival}
                  onChange={setArrival}
                />

                <div className="field">

                  <label>DEPART</label>

                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    min={todayStr}
                    required
                  />

                </div>

                <div className="field">

                  <label>RETURN</label>

                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    disabled={tripType !== "roundtrip"}
                    style={{ opacity: tripType !== "roundtrip" ? 0.5 : 1 }}
                    min={departureDate}
                    required={tripType === "roundtrip"}
                  />

                </div>

                <div className="field full">

                  <label>TRAVELLERS</label>

                  <select
                    value={travellersOption}
                    onChange={(e) => setTravellersOption(e.target.value)}
                  >

                    <option value="1-economy">1 Traveller • Economy</option>

                    <option value="2-economy">2 Travellers • Economy</option>

                    <option value="business">Business Class</option>

                  </select>

                </div>

              </div>

              <div className="booking-options">

                <label>

                  <input type="checkbox" defaultChecked />

                  Non-stop only

                </label>

                <label>

                  <input type="checkbox" defaultChecked />

                  Free cancellation

                </label>

                <label>

                  <input type="checkbox" defaultChecked />

                  Flexible dates

                </label>

              </div>

              <button type="submit" className="search-flight-btn" disabled={isLoading}>

                {isLoading ? "Searching..." : "Find Cheap Flights →"}

              </button>
            </form>

          </div>

        </div>

      </section>

      {(isLoading || error || flights) && (
        <FlightResults
          results={flights}
          returnResults={returnFlights}
          isLoading={isLoading}
          error={error}
          searchParams={searchParams}
        />
      )}

      {/* Stats */}

      <section className="hero-stats">

        <div className="container stats-wrapper">

          <div>

            <h2>500+</h2>

            <p>Airlines</p>

          </div>

          <div>

            <h2>5M+</h2>

            <p>Bookings</p>

          </div>

          <div>

            <h2>190+</h2>

            <p>Countries</p>

          </div>

          <div>

            <h2>24/7</h2>

            <p>Support</p>

          </div>

        </div>

      </section>
            {/* ================= FEATURES ================= */}

      <section className="features-section">

        <div className="container">

          <div className="section-heading">

            <span>WHY ROAMIFY</span>

            <h2>Why Travellers Choose Roamify</h2>

            <p>
              Everything you need for a smooth journey—from searching the
              cheapest flights to instant confirmation and premium customer
              support.
            </p>

          </div>

          <div className="features-grid">

            <div className="feature-card">

              <div className="feature-icon">💰</div>

              <h3>Best Price Guarantee</h3>

              <p>
                We compare hundreds of airlines to bring you the lowest fares
                every day.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon">✈️</div>

              <h3>500+ Airlines</h3>

              <p>
                Compare domestic and international airlines instantly in one
                place.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon">🔒</div>

              <h3>Secure Booking</h3>

              <p>
                Safe encrypted payment gateway with instant ticket
                confirmation.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon">🎧</div>

              <h3>24/7 Support</h3>

              <p>
                Our travel experts are available anytime before and after your
                booking.
              </p>

            </div>

          </div>

        </div>

      </section>



      {/* ================= POPULAR DEALS ================= */}

      <section className="deals-section">

        <div className="container">

          <div className="section-heading">

            <span>TOP DESTINATIONS</span>

            <h2>Popular Flight Deals</h2>

            <p>
              Explore our most booked destinations with unbeatable prices.
            </p>

          </div>

          <div className="deals-grid">

            <div className="deal-card">

              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900"
                alt="Dubai"
              />

              <div className="deal-content">

                <h3>Delhi → Dubai</h3>

                <p>Starting from</p>

                <h4>₹12,999</h4>

                <button>Book Now</button>

              </div>

            </div>

            <div className="deal-card">

              <img
                src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900"
                alt="Singapore"
              />

              <div className="deal-content">

                <h3>Mumbai → Singapore</h3>

                <p>Starting from</p>

                <h4>₹15,499</h4>

                <button>Book Now</button>

              </div>

            </div>

            <div className="deal-card">

              <img
                src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900"
                alt="Bangkok"
              />

              <div className="deal-content">

                <h3>Bangalore → Bangkok</h3>

                <p>Starting from</p>

                <h4>₹10,999</h4>

                <button>Book Now</button>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* ================= AIRLINES ================= */}

      <section className="airlines-section">

        <div className="container">

          <div className="section-heading">

            <span>TRUSTED WORLDWIDE</span>

            <h2>Our Airline Partners</h2>

            <p>
              Compare fares from the world's leading airlines and travel with confidence.
            </p>

          </div>

          <div className="airlines-grid">

            <div className="airline-card">✈ Emirates</div>

            <div className="airline-card">🇸🇬 Singapore Airlines</div>

            <div className="airline-card">🇮🇳 Air India</div>

            <div className="airline-card">🇶🇦 Qatar Airways</div>

            <div className="airline-card">🇦🇪 Etihad</div>

            <div className="airline-card">🇬🇧 British Airways</div>

          </div>

        </div>

      </section>


      {/* ================= TESTIMONIALS ================= */}

      <section className="testimonial-section">

        <div className="container">

          <div className="section-heading">

            <span>HAPPY TRAVELLERS</span>

            <h2>What Our Customers Say</h2>

          </div>

          <div className="testimonial-grid">

            <div className="testimonial-card">

              <p>
                "Found the cheapest ticket to Dubai within minutes. Booking
                was incredibly easy."
              </p>

              <h4>— Rahul Sharma</h4>

            </div>

            <div className="testimonial-card">

              <p>
                "Amazing interface and instant confirmation. I saved nearly
                ₹8,000 on my international trip."
              </p>

              <h4>— Priya Kapoor</h4>

            </div>

            <div className="testimonial-card">

              <p>
                "The customer support team helped me change my flight within
                five minutes."
              </p>

              <h4>— Ahmed Khan</h4>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FAQ ================= */}

      <section className="faq-section">

        <div className="container">

          <div className="section-heading">

            <span>FAQ</span>

            <h2>Frequently Asked Questions</h2>

          </div>

          <div className="faq-list">

            <div className="faq-item">

              <h3>How do I get the cheapest flight?</h3>

              <p>
                Book early, compare flexible dates and enable price alerts.
              </p>

            </div>

            <div className="faq-item">

              <h3>Can I cancel my booking?</h3>

              <p>
                Yes. Cancellation depends on the airline's policy selected during booking.
              </p>

            </div>

            <div className="faq-item">

              <h3>Are there any hidden charges?</h3>

              <p>
                No. Roamify always shows transparent pricing before payment.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta-section">

        <div className="container">

          <h2>Ready for Your Next Adventure?</h2>

          <p>
            Compare prices from 500+ airlines and book your dream trip today.
          </p>

          <button>
            Explore Flights
          </button>

        </div>

      </section>
      <Footer />

    </div>
  );
}

export default CheapFlights;