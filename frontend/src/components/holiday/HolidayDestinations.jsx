import {
    FaArrowRight,
    FaMapMarkerAlt,
  } from "react-icons/fa";
  
  import "../../styles/holiday.css";
  
  const destinations = [
  
    {
      city: "Bali",
      season: "Summer Escape",
      price: "From ₹28,999",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    },
  
    {
      city: "Paris",
      season: "Christmas Markets",
      price: "From ₹48,999",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    },
  
    {
      city: "Tokyo",
      season: "Spring Blossoms",
      price: "From ₹52,999",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    },
  
    {
      city: "Maldives",
      season: "Luxury Holiday",
      price: "From ₹34,999",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800",
    },
  
    {
      city: "Goa",
      season: "Beach Vacation",
      price: "From ₹8,999",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    },
  
    {
      city: "Switzerland",
      season: "Winter Wonderland",
      price: "From ₹59,999",
      image:
        "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=800",
    },
  
  ];
  
  function HolidayDestinations() {
  
    return (
  
      <section className="holiday-destinations">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
  
              POPULAR DESTINATIONS
  
            </span>
  
            <h2>
  
              Where Will Your Next Holiday Take You?
  
            </h2>
  
            <p>
  
              Discover handpicked destinations with exclusive
              seasonal flight offers.
  
            </p>
  
          </div>
  
          <div className="destination-grid">
  
            {destinations.map((item,index)=>(
  
              <div
                className="destination-card"
                key={index}
              >
  
                <img
                  src={item.image}
                  alt={item.city}
                />
  
                <div className="destination-overlay">
  
                  <span>
  
                    <FaMapMarkerAlt />
  
                    {item.season}
  
                  </span>
  
                  <h3>
  
                    {item.city}
  
                  </h3>
  
                  <div className="destination-bottom">
  
                    <div>
  
                      <small>Starting From</small>
  
                      <h4>{item.price}</h4>
  
                    </div>
  
                    <button>
  
                      <FaArrowRight />
  
                    </button>
  
                  </div>
  
                </div>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
  
    );
  
  }
  
  export default HolidayDestinations;