import "../../styles/destinations.css";
import { FaPlaneDeparture, FaGlobeAmericas } from "react-icons/fa";

function Hero() {
  return (
    <section className="dest-hero">

      <div className="container dest-hero-container">

        <div className="dest-hero-left">

          <span className="dest-badge">

            <FaGlobeAmericas />

            Explore Worldwide

          </span>

          <h1>

            Find Your Next
            <br />
            Dream Destination

          </h1>

          <p>

            Discover incredible cities across the globe.
            Browse destinations by region, compare flight
            prices and plan your next unforgettable journey
            with Roamify.

          </p>

          <button className="dest-btn">

            <FaPlaneDeparture />

            Explore Destinations

          </button>

        </div>

        <div className="dest-hero-right">

          <div className="hero-card">

            <h3>500+</h3>

            <span>Destinations</span>

          </div>

          <div className="hero-card">

            <h3>150+</h3>

            <span>Airlines</span>

          </div>

          <div className="hero-card">

            <h3>70+</h3>

            <span>Countries</span>

          </div>

          <div className="hero-card">

            <h3>24/7</h3>

            <span>Travel Support</span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;