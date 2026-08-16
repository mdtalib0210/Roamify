import "../../styles/multiCity.css";

function MultiCityHero() {
  return (
    <section className="mc-hero">
      <div className="mc-overlay"></div>
      <div className="container mc-content">
        <span className="hero-badge">🌍 MULTI-CITY FLIGHTS</span>
        <h1>
          One Journey.
          <br />
          Multiple Destinations.
        </h1>
        <p>
          Build the perfect itinerary by combining multiple cities into one
          seamless booking. Discover more while spending less.
        </p>
      </div>
    </section>
  );
}

export default MultiCityHero;