import {
    FaStar,
    FaMapMarkerAlt,
    FaCheckCircle,
  } from "react-icons/fa";
  
  import "../../styles/home.css";
  
  const reviews = [
    {
      name: "Sarah Johnson",
      location: "London, UK",
      destination: "Tokyo",
      image: "https://i.pravatar.cc/150?img=32",
      review:
        "Roamify helped me save almost ₹18,000 on my Japan trip. The booking experience was incredibly smooth.",
    },
    {
      name: "Rohan Mehta",
      location: "Mumbai, India",
      destination: "Paris",
      image: "https://i.pravatar.cc/150?img=15",
      review:
        "The multi-city booking feature made planning my Europe vacation effortless. Highly recommended!",
    },
    {
      name: "Emily Carter",
      location: "Sydney, Australia",
      destination: "Bali",
      image: "https://i.pravatar.cc/150?img=47",
      review:
        "Beautiful interface, amazing prices and excellent customer support. My favourite travel platform now.",
    },
  ];
  
  function Testimonials() {
    return (
      <section className="testimonial-section">
  
        <div className="container">
  
          <div className="section-title">
  
            <span>TRUSTED WORLDWIDE</span>
  
            <h2>What Our Travellers Say</h2>
  
            <p>
              Thousands of travellers trust Roamify for unforgettable journeys.
            </p>
  
          </div>
  
          <div className="testimonial-grid">
  
            {reviews.map((user, index) => (
  
              <div
                className="testimonial-card"
                key={index}
              >
  
                <div className="testimonial-top">
  
                  <img
                    src={user.image}
                    alt={user.name}
                  />
  
                  <div>
  
                    <h3>
  
                      {user.name}
  
                      <FaCheckCircle className="verified"/>
  
                    </h3>
  
                    <p>
  
                      <FaMapMarkerAlt />
  
                      {user.location}
  
                    </p>
  
                  </div>
  
                </div>
  
                <div className="stars">
  
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
  
                </div>
  
                <p className="testimonial-review">
  
                  "{user.review}"
  
                </p>
  
                <span className="destination-tag">
  
                  ✈ {user.destination}
  
                </span>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default Testimonials;