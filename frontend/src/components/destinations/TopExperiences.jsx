import {
    FaLandmark,
    FaMountain,
    FaUmbrellaBeach,
    FaTheaterMasks,
    FaCity,
    FaTree,
  } from "react-icons/fa";
  
  import "../../styles/destinations.css";
  
  const experiences = [
    {
      icon: <FaLandmark />,
      title: "Historic Landmarks",
      place: "Paris, France",
    },
    {
      icon: <FaMountain />,
      title: "Mountain Adventures",
      place: "Swiss Alps",
    },
    {
      icon: <FaUmbrellaBeach />,
      title: "Island Escapes",
      place: "Bali, Indonesia",
    },
    {
      icon: <FaTree />,
      title: "Nature Trails",
      place: "Kyoto, Japan",
    },
    {
      icon: <FaTheaterMasks />,
      title: "Entertainment",
      place: "New York, USA",
    },
    {
      icon: <FaCity />,
      title: "Modern Skylines",
      place: "Dubai, UAE",
    },
  ];
  
  function TopExperiences() {
    return (
      <section className="dest-exp-section">
  
        <div className="container">
  
          <div className="section-heading">
  
            <span className="section-tag">
              EXPERIENCES
            </span>
  
            <h2>
              Things You'll Love To Experience
            </h2>
  
            <p>
              Every destination has something unforgettable waiting for you.
            </p>
  
          </div>
  
          <div className="dest-exp-grid">
  
            {experiences.map((item, index) => (
  
              <div
                className="dest-exp-card"
                key={index}
              >
  
                <div className="dest-exp-icon">
  
                  {item.icon}
  
                </div>
  
                <h3>{item.title}</h3>
  
                <p>{item.place}</p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default TopExperiences;