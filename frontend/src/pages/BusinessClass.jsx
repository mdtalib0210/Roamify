import React, { useState } from "react";
import { useFlights } from "../context/FlightContext";
import AirportAutocomplete from "../components/home/AirportAutocomplete";
import FlightResults from "../components/home/FlightResults";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/businessClass.css";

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

function BusinessClass() {
  const { flights, returnFlights, isLoading, error, searchParams, searchFlights } = useFlights();
  const todayStr = getTodayString();

  const [departure, setDeparture] = useState(DEFAULT_DEPARTURE);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);
  const [departureDate, setDepartureDate] = useState(todayStr);
  const [returnDate, setReturnDate] = useState(getFutureDateString(7));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!departure?.code || !arrival?.code || !departureDate) {
      alert("Please select departure, arrival and date fields.");
      return;
    }

    searchFlights({
      departure_id: departure.code,
      arrival_id: arrival.code,
      departure_label: departure.label || departure.name,
      arrival_label: arrival.label || arrival.name,
      outbound_date: departureDate,
      return_date: returnDate,
      trip_type: returnDate ? "roundtrip" : "oneway",
      travel_class: "BUSINESS",
      adults: 1,
    });
  };

  return (
    <div className="business-page">
      <Navbar />

      {/* Breadcrumb */}

      <section className="business-breadcrumb">

        <div className="container">

          <span>Home</span>

          <span>/</span>

          <span>Flights</span>

          <span>/</span>

          <strong>Business Class</strong>

        </div>

      </section>

      {/* Hero */}

      <section className="business-hero">

        <div className="container business-hero-wrapper">

          <div className="business-left">

            <span className="business-chip">
              LUXURY TRAVEL EXPERIENCE
            </span>

            <h1>
              Fly Business Class
              <br />
              <span>in Comfort & Style.</span>
            </h1>

            <p>
              Discover premium cabins with lie-flat seats, gourmet dining,
              exclusive lounges and world-class service—all at competitive
              prices through Roamify.
            </p>

            <div className="business-points">

              <div>✔ Priority Check-In</div>

              <div>✔ Lounge Access</div>

              <div>✔ Lie-flat Seats</div>

              <div>✔ Gourmet Dining</div>

            </div>

          </div>

          <div className="business-card">

            <h2>Search Business Class Flights</h2>

            <form onSubmit={handleSubmit}>
              <div className="business-grid">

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

                <div className="business-field">

                  <label>DEPART</label>

                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    min={todayStr}
                    required
                  />

                </div>

                <div className="business-field">

                  <label>RETURN</label>

                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={departureDate}
                  />

                </div>

              </div>

              <button type="submit" className="business-btn" disabled={isLoading}>
                {isLoading ? "Searching..." : "Search Business Deals"}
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

      <section className="business-stats">

        <div className="container business-stats-grid">

          <div>

            <h2>120+</h2>

            <p>Luxury Airlines</p>

          </div>

          <div>

            <h2>80+</h2>

            <p>Airport Lounges</p>

          </div>

          <div>

            <h2>24/7</h2>

            <p>Concierge Support</p>

          </div>

          <div>

            <h2>100%</h2>

            <p>Premium Comfort</p>

          </div>

        </div>

      </section>
            {/* ================= BENEFITS ================= */}

      <section className="benefits-section">

        <div className="container">

          <div className="section-heading">

            <span>WHY BUSINESS CLASS</span>

            <h2>Experience Luxury Above The Clouds</h2>

            <p>
              Enjoy every journey with exclusive premium services designed for
              comfort, convenience and elegance.
            </p>

          </div>

          <div className="benefits-grid">

            <div className="benefit-card">

              <div className="benefit-icon">💺</div>

              <h3>Lie-Flat Seats</h3>

              <p>
                Relax in spacious seats that convert into fully flat beds for
                maximum comfort.
              </p>

            </div>

            <div className="benefit-card">

              <div className="benefit-icon">🍽</div>

              <h3>Fine Dining</h3>

              <p>
                Enjoy chef-curated gourmet meals with premium beverages during
                your flight.
              </p>

            </div>

            <div className="benefit-card">

              <div className="benefit-icon">🛋</div>

              <h3>Luxury Lounges</h3>

              <p>
                Access exclusive airport lounges with complimentary food,
                drinks and Wi-Fi.
              </p>

            </div>

            <div className="benefit-card">

              <div className="benefit-icon">🧳</div>

              <h3>Extra Baggage</h3>

              <p>
                Carry more luggage with generous baggage allowances on premium
                fares.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= AIRLINES ================= */}

      <section className="premium-airlines">

        <div className="container">

          <div className="section-heading">

            <span>PREMIUM AIRLINES</span>

            <h2>Fly With The World's Finest Airlines</h2>

          </div>

          <div className="airline-grid">

            <div className="airline-box">Emirates</div>

            <div className="airline-box">Qatar Airways</div>

            <div className="airline-box">Singapore Airlines</div>

            <div className="airline-box">Etihad</div>

            <div className="airline-box">Lufthansa</div>

            <div className="airline-box">British Airways</div>

          </div>

        </div>

      </section>
      {/* ================= CABIN GALLERY ================= */}

<section className="gallery-section">

  <div className="container">

    <div className="section-heading">

      <span>PREMIUM EXPERIENCE</span>

      <h2>Inside Business Class</h2>

      <p>
        Discover the comfort and elegance that make every journey unforgettable.
      </p>

    </div>

    <div className="gallery-grid">

      <div className="gallery-card">

        <img
          src="https://images.unsplash.com/photo-1540339832862-474599807836?w=900"
          alt="Business Seat"
        />

        <h3>Luxury Seating</h3>

      </div>

      <div className="gallery-card">

        <img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=900"
          alt="Dining"
        />

        <h3>Fine Dining</h3>

      </div>

      <div className="gallery-card">

        <img
          src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=900"
          alt="Lounge"
        />

        <h3>VIP Lounge</h3>

      </div>

    </div>

  </div>

</section>


{/* ================= CTA ================= */}

<section className="business-cta">

  <div className="container">

    <h2>
      Upgrade Your Next Journey
    </h2>

    <p>
      Enjoy luxury, privacy and world-class comfort with Roamify Business Class.
    </p>

    <button>
      Book Business Class
    </button>

  </div>

</section>
      <Footer />

    </div>
  );
}

export default BusinessClass;