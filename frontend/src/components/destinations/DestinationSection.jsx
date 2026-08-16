import "../../styles/destinations.css";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

function DestinationSection({ id, title, destinations }) {
  return (
    <section id={id} className="destination-section">

      <div className="container">

        <div className="section-heading">

          <span className="section-tag">
            {title.toUpperCase()}
          </span>

          <h2>
            Discover {title}
          </h2>

          <p>
            Explore the most popular destinations across {title}.
          </p>

        </div>

        <div className="destination-grid">

          {destinations.map((item, index) => (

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

                  {item.country}

                </span>

                <h3>

                  {item.city}

                </h3>

                <p>

                  {item.description}

                </p>

                <div className="destination-footer">

                  <div>

                    <small>Flights From</small>

                    <h4>

                      {item.price}

                    </h4>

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

export default DestinationSection;