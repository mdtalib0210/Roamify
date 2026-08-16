import {
    FaGift,
    FaPlaneDeparture,
    FaUmbrellaBeach,
    FaMountain,
    FaLeaf,
    FaGlobe,
  } from "react-icons/fa";
  
  import "../../styles/holiday.css";
  
  const holidays = [
    {
      icon: <FaGift />,
      title: "Christmas Deals",
      subtitle: "Festive Escapes",
      price: "From ₹18,999",
      description:
        "Celebrate the festive season with exclusive international and domestic flight offers.",
    },
    {
      icon: <FaPlaneDeparture />,
      title: "New Year Trips",
      subtitle: "Welcome 2027",
      price: "From ₹16,499",
      description:
        "Start the new year by exploring exciting destinations at unbeatable prices.",
    },
    {
      icon: <FaLeaf />,
      title: "Thanksgiving",
      subtitle: "Family Getaways",
      price: "From ₹13,999",
      description:
        "Fly home or discover new destinations with our seasonal Thanksgiving deals.",
    },
    {
      icon: <FaUmbrellaBeach />,
      title: "Summer Holidays",
      subtitle: "Beach Escapes",
      price: "From ₹14,999",
      description:
        "Enjoy sunshine, beaches, and unforgettable vacations around the world.",
    },
    {
      icon: <FaMountain />,
      title: "Autumn Adventures",
      subtitle: "Nature Retreats",
      price: "From ₹12,499",
      description:
        "Experience breathtaking landscapes and colourful autumn destinations.",
    },
    {
      icon: <FaGlobe />,
      title: "Spring Break",
      subtitle: "Global Adventures",
      price: "From ₹22,499",
      description:
        "Discover exciting cities and relaxing beaches with special Spring Break offers.",
    },
  ];
  
  function HolidayCategories() {
    return (
      <section className="holiday-categories">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
              HOLIDAY COLLECTIONS
            </span>
  
            <h2>Find Deals For Every Season</h2>
  
            <p>
              Whether you're planning a festive vacation or a relaxing summer
              escape, Roamify helps you find the best fares all year round.
            </p>
  
          </div>
  
          <div className="holiday-grid">
  
            {holidays.map((holiday, index) => (
  
              <div
                className="holiday-card"
                key={index}
              >
  
                <div className="holiday-icon">
  
                  {holiday.icon}
  
                </div>
  
                <span className="holiday-subtitle">
  
                  {holiday.subtitle}
  
                </span>
  
                <h3>
  
                  {holiday.title}
  
                </h3>
  
                <p>
  
                  {holiday.description}
  
                </p>
  
                <div className="holiday-price">
  
                  {holiday.price}
  
                </div>
  
                <button>
  
                  Explore Deals
  
                </button>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default HolidayCategories;