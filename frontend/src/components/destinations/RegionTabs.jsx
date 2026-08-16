import "../../styles/destinations.css";

const regions = [
  { name: "USA", target: "usa" },
  { name: "Europe", target: "europe" },
  { name: "Asia", target: "asia" },
];

function RegionTabs() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="region-tabs">

      <div className="container">

        <h2 className="region-heading">
          Explore by Region
        </h2>

        <div className="tabs-wrapper">

          {regions.map((region) => (

            <button
              key={region.target}
              className="region-tab"
              onClick={() => scrollToSection(region.target)}
            >
              {region.name}
            </button>

          ))}

        </div>

      </div>

    </section>
  );
}

export default RegionTabs;