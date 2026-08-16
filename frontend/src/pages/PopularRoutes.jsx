import React from "react";
import "../styles/popularRoutes.css";

function PopularRoutes() {
  return (
    <div className="routes-page">

      {/* Breadcrumb */}

      <section className="routes-breadcrumb">

        <div className="container">

          <span>Home</span>

          <span>/</span>

          <span>Flights</span>

          <span>/</span>

          <strong>Popular Routes</strong>

        </div>

      </section>

      {/* Hero */}

      <section className="routes-hero">

        <div className="container routes-hero-wrapper">

          <div className="routes-left">

            <span className="routes-chip">
              MOST BOOKED DESTINATIONS
            </span>

            <h1>
              Explore The World's
              <br />
              <span>Favourite Routes.</span>
            </h1>

            <p>
              Compare fares on the most popular domestic and international
              flight routes with Roamify and discover your next destination.
            </p>

            <div className="route-highlights">

              <div>✔ Lowest Fares</div>

              <div>✔ Direct Flights</div>

              <div>✔ 500+ Airlines</div>

              <div>✔ Instant Booking</div>

            </div>

          </div>

          <div className="route-search-card">

            <h2>Search Popular Routes</h2>

            <div className="route-grid">

              <div className="route-field">

                <label>FROM</label>

                <input
                  type="text"
                  placeholder="Departure"
                />

              </div>

              <div className="route-field">

                <label>TO</label>

                <input
                  type="text"
                  placeholder="Destination"
                />

              </div>

              <div className="route-field">

                <label>DEPART</label>

                <input
                  type="date"
                />

              </div>

              <div className="route-field">

                <label>RETURN</label>

                <input
                  type="date"
                />

              </div>

            </div>

            <button className="route-btn">

              Search Routes

            </button>

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="route-stats">

        <div className="container route-stats-grid">

          <div>

            <h2>250+</h2>

            <p>Popular Routes</p>

          </div>

          <div>

            <h2>500+</h2>

            <p>Airlines</p>

          </div>

          <div>

            <h2>150+</h2>

            <p>Countries</p>

          </div>

          <div>

            <h2>5M+</h2>

            <p>Travellers</p>

          </div>

        </div>

      </section>
            {/* ================= POPULAR ROUTES ================= */}

      <section className="popular-routes-section">

        <div className="container">

          <div className="section-heading">

            <span>TOP DESTINATIONS</span>

            <h2>Most Popular Flight Routes</h2>

            <p>
              Discover the routes that travellers book the most with Roamify.
            </p>

          </div>

          <div className="routes-grid">

            <div className="route-card">

              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900"
                alt="Dubai"
              />

              <div className="route-content">

                <span className="route-badge">
                  Most Booked
                </span>

                <h3>Delhi → Dubai</h3>

                <p>Emirates • 3h 45m</p>

                <h4>₹12,999</h4>

                <button>Book Now</button>

              </div>

            </div>

            <div className="route-card">

              <img
                src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900"
                alt="Singapore"
              />

              <div className="route-content">

                <span className="route-badge">
                  Trending
                </span>

                <h3>Mumbai → Singapore</h3>

                <p>Singapore Airlines • 5h 20m</p>

                <h4>₹15,499</h4>

                <button>Book Now</button>

              </div>

            </div>

            <div className="route-card">

              <img
                src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900"
                alt="Bangkok"
              />

              <div className="route-content">

                <span className="route-badge">
                  Hot Deal
                </span>

                <h3>Bangalore → Bangkok</h3>

                <p>Thai Airways • 4h 10m</p>

                <h4>₹10,999</h4>

                <button>Book Now</button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= WHY THESE ROUTES ================= */}

      <section className="route-benefits">

        <div className="container">

          <div className="section-heading">

            <span>WHY CHOOSE US</span>

            <h2>Why These Routes Are Popular</h2>

          </div>

          <div className="benefits-grid">

            <div className="benefit-box">
              <h3>💰 Best Prices</h3>
              <p>Compare hundreds of airlines instantly.</p>
            </div>

            <div className="benefit-box">
              <h3>✈ Direct Flights</h3>
              <p>More non-stop options than ever before.</p>
            </div>

            <div className="benefit-box">
              <h3>🕒 Flexible Booking</h3>
              <p>Easy date changes on selected airlines.</p>
            </div>

            <div className="benefit-box">
              <h3>🌍 Worldwide Network</h3>
              <p>Travel to over 150 countries with Roamify.</p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default PopularRoutes;