import "../../styles/destinations.css";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

const destinations = [
  {
    city: "Paris",
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    price: "From ₹42,999",
  },
  {
    city: "Tokyo",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200",
    price: "From ₹48,999",
  },
  {
    city: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
    price: "From ₹29,999",
  },
];

function FeaturedDestinations() {
  return (
    <section className="featured-destinations">

      <div className="container">

        <div className="section-heading">

          <span className="section-tag">

            FEATURED DESTINATIONS

          </span>

          <h2>

            Explore Our Most Popular Places

          </h2>

          <p>

            Hand-picked destinations loved by thousands of travellers.

          </p>

        </div>

        <div className="featured-grid">

          {destinations.map((destination, index) => (

            <div
              className="featured-destination-card"
              key={index}
            >

              <img
                src={destination.image}
                alt={destination.city}
              />

              <div className="featured-overlay">

                <span className="popular-tag">

                  Popular

                </span>

                <div className="featured-info">

                  <span className="location">

                    <FaMapMarkerAlt />

                    {destination.country}

                  </span>

                  <h3>

                    {destination.city}

                  </h3>

                  <div className="featured-bottom">

                    <div>

                      <small>Starting From</small>

                      <h4>

                        {destination.price}

                      </h4>

                    </div>

                    <button>

                      <FaArrowRight />

                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedDestinations;