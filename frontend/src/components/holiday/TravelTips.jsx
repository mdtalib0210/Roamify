import {
    FaCalendarCheck,
    FaBell,
    FaSuitcaseRolling,
    FaCreditCard,
  } from "react-icons/fa";
  
  import "../../styles/holiday.css";
  
  const tips = [
    {
      icon: <FaCalendarCheck />,
      title: "Book Early",
      description:
        "Holiday fares increase as travel dates approach. Booking several weeks in advance helps secure the best prices.",
    },
    {
      icon: <FaBell />,
      title: "Enable Price Alerts",
      description:
        "Track airfare changes and receive instant notifications whenever prices drop for your preferred destination.",
    },
    {
      icon: <FaSuitcaseRolling />,
      title: "Pack Smart",
      description:
        "Travel light and check airline baggage policies before departure to avoid unnecessary baggage charges.",
    },
    {
      icon: <FaCreditCard />,
      title: "Compare Payment Options",
      description:
        "Use reward cards or travel offers to maximise savings while booking your flights.",
    },
  ];
  
  function TravelTips() {
    return (
      <section className="travel-tips">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
              TRAVEL SMARTER
            </span>
  
            <h2>Holiday Travel Tips</h2>
  
            <p>
              A few simple planning tips can help you save money and enjoy a
              smoother holiday journey.
            </p>
  
          </div>
  
          <div className="tips-grid">
  
            {tips.map((tip, index) => (
  
              <div
                className="tip-card"
                key={index}
              >
  
                <div className="tip-number">
  
                  0{index + 1}
  
                </div>
  
                <div className="tip-icon">
  
                  {tip.icon}
  
                </div>
  
                <h3>
  
                  {tip.title}
  
                </h3>
  
                <p>
  
                  {tip.description}
  
                </p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default TravelTips;