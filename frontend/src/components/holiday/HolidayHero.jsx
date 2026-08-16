import "../../styles/holiday.css";

function HolidayHero() {
  return (
    <section className="holiday-hero">

      <div className="container holiday-hero-content">

        <span className="holiday-tag">
          🎉 Exclusive Holiday Deals
        </span>

        <h1>
          Celebrate More.
          <br />
          Spend Less.
        </h1>

        <p>
          Discover exclusive holiday flight offers, festive travel packages,
          and seasonal airfare deals to your favourite destinations.
        </p>

        <button className="holiday-btn">
          Explore Holiday Deals
        </button>

      </div>

    </section>
  );
}

export default HolidayHero;