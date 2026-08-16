import {
    FaStar,
    FaPlaneDeparture,
  } from "react-icons/fa";
  
  import "../../styles/holiday.css";
  
  const deals = [
    {
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      destination: "Goa",
      title: "Christmas Escape",
      discount: "35% OFF",
      price: "₹12,999",
      oldPrice: "₹19,999",
    },
    {
      image:
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1",
      destination: "Bali",
      title: "New Year Special",
      discount: "30% OFF",
      price: "₹28,999",
      oldPrice: "₹39,999",
    },
    {
      image:
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
      destination: "Paris",
      title: "Winter Holiday",
      discount: "40% OFF",
      price: "₹48,999",
      oldPrice: "₹65,999",
    },
  ];
  
  function HolidayFeaturedDeals() {
  
    return (
  
      <section className="featured-holiday">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
  
              FEATURED OFFERS
  
            </span>
  
            <h2>Top Holiday Flight Deals</h2>
  
            <p>
  
              Limited-time airfare offers for your favourite
              holiday destinations.
  
            </p>
  
          </div>
  
          <div className="featured-grid">
  
            {deals.map((deal, index) => (
  
              <div
                className="featured-card"
                key={index}
              >
  
                <div
                  className="featured-image"
                  style={{
                    backgroundImage: `url(${deal.image})`,
                  }}
                >
  
                  <span className="discount-badge">
  
                    {deal.discount}
  
                  </span>
  
                </div>
  
                <div className="featured-content">
  
                  <div className="destination">
  
                    <FaPlaneDeparture />
  
                    {deal.destination}
  
                  </div>
  
                  <h3>
  
                    {deal.title}
  
                  </h3>
  
                  <div className="rating">
  
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
  
                  </div>
  
                  <div className="price-row">
  
                    <span className="price">
  
                      {deal.price}
  
                    </span>
  
                    <span className="old-price">
  
                      {deal.oldPrice}
  
                    </span>
  
                  </div>
  
                  <button>
  
                    Book Now
  
                  </button>
  
                </div>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
  
    );
  
  }
  
  export default HolidayFeaturedDeals;