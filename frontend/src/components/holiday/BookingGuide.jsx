import {
    FaCalendarAlt,
    FaClock,
    FaChartLine,
  } from "react-icons/fa";
  
  import "../../styles/holiday.css";
  
  const guide = [
    {
      holiday: "Christmas",
      window: "Book 3–5 Months Early",
      icon: <FaCalendarAlt />,
      color: "blue",
      text: "December flights become expensive very quickly. Booking early helps secure the lowest fares."
    },
    {
      holiday: "Thanksgiving",
      window: "Book 6–8 Weeks Early",
      icon: <FaClock />,
      color: "orange",
      text: "One of the busiest travel periods of the year. Early booking saves up to 35%."
    },
    {
      holiday: "Summer Holidays",
      window: "Book 2–3 Months Early",
      icon: <FaChartLine />,
      color: "green",
      text: "Popular beach destinations fill up fast. Reserve early for better prices."
    }
  ];
  
  function BookingGuide() {
  
    return (
  
      <section className="booking-guide">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
  
              BOOK SMARTER
  
            </span>
  
            <h2>
  
              Best Time To Book Holiday Flights
  
            </h2>
  
            <p>
  
              Our travel experts analyse airfare trends throughout the year to help
              you secure the best deals before prices increase.
  
            </p>
  
          </div>
  
          <div className="booking-grid">
  
            {guide.map((item,index)=>(
  
              <div
                className="booking-card"
                key={index}
              >
  
                <div className={`booking-icon ${item.color}`}>
  
                  {item.icon}
  
                </div>
  
                <h3>
  
                  {item.holiday}
  
                </h3>
  
                <h4>
  
                  {item.window}
  
                </h4>
  
                <p>
  
                  {item.text}
  
                </p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
  
    );
  
  }
  
  export default BookingGuide;