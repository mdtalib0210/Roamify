import {
    FaPlane,
    FaGlobe,
  } from "react-icons/fa";
  
  import "../../styles/home.css";
  
  const airlines = [
    {
      name: "Emirates",
      country: "Dubai, UAE",
      flights: "120+ Routes",
    },
    {
      name: "Qatar Airways",
      country: "Doha, Qatar",
      flights: "100+ Routes",
    },
    {
      name: "Singapore Airlines",
      country: "Singapore",
      flights: "95+ Routes",
    },
    {
      name: "Air India",
      country: "India",
      flights: "140+ Routes",
    },
    {
      name: "IndiGo",
      country: "India",
      flights: "180+ Routes",
    },
    {
      name: "Lufthansa",
      country: "Germany",
      flights: "90+ Routes",
    },
  ];
  
  function AirlinePartners() {
    return (
      <section className="airlines-section">
  
        <div className="container">
  
          <div className="section-title">
  
            <span>OUR PARTNERS</span>
  
            <h2>Fly With The World's Best Airlines</h2>
  
            <p>
              Compare prices and book flights from trusted
              domestic and international airlines.
            </p>
  
          </div>
  
          <div className="airline-grid">
  
            {airlines.map((airline, index) => (
  
              <div
                className="airline-card"
                key={index}
              >
  
                <div className="airline-icon">
  
                  <FaPlane />
  
                </div>
  
                <h3>{airline.name}</h3>
  
                <p>{airline.country}</p>
  
                <span>
  
                  <FaGlobe />
  
                  {airline.flights}
  
                </span>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default AirlinePartners;