import "../../styles/destinations.css";
import { FaArrowRight } from "react-icons/fa";

const stories = [
  {
    title: "Kyoto in Cherry Blossom Season",
    description:
      "Experience Japan's breathtaking sakura season with ancient temples, peaceful gardens and unforgettable culture.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",
  },
  {
    title: "Swiss Alps Winter Escape",
    description:
      "Snow-covered mountains, scenic train journeys and world-famous ski resorts await your next adventure.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
  },
  {
    title: "Santorini Sunsets",
    description:
      "Whitewashed villages, blue domes and magical sunsets overlooking the Aegean Sea.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
  },
];

function TravelInspiration() {
  return (
    <section className="travel-inspiration">

      <div className="container">

        <div className="section-heading">

          <span className="section-tag">
            TRAVEL INSPIRATION
          </span>

          <h2>
            Discover Stories Worth Travelling For
          </h2>

          <p>
            Get inspired by some of the world's most unforgettable destinations
            before planning your next adventure.
          </p>

        </div>

        <div className="story-grid">

          {stories.map((story, index) => (

            <div
              className="story-card"
              key={index}
            >

              <img
                src={story.image}
                alt={story.title}
              />

              <div className="story-content">

                <h3>{story.title}</h3>

                <p>{story.description}</p>

                <button>

                  Explore Story

                  <FaArrowRight />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default TravelInspiration;