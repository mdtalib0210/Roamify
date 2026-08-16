import {
    FaShieldAlt,
    FaMoneyBillWave,
    FaPlaneDeparture,
    FaRobot,
    FaHeadset,
    FaBolt,
  } from "react-icons/fa";
  
  import "../../styles/home.css";
  
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Secure Booking",
      text: "Every booking is protected with advanced encryption and trusted payment gateways.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Best Price Guarantee",
      text: "Compare fares from hundreds of airlines and always get the best available deal.",
    },
    {
      icon: <FaPlaneDeparture />,
      title: "500+ Airline Partners",
      text: "Fly anywhere with access to domestic and international airlines worldwide.",
    },
    {
      icon: <FaRobot />,
      title: "Smart Recommendations",
      text: "Receive personalized flight suggestions based on your travel preferences.",
    },
    {
      icon: <FaBolt />,
      title: "Instant Booking",
      text: "Book your flights within seconds with instant ticket confirmation.",
    },
    {
      icon: <FaHeadset />,
      title: "24×7 Customer Support",
      text: "Travel confidently knowing our support team is always ready to help.",
    },
  ];
  
  function HowItWorks() {
    return (
      <section className="why-roamify">
  
        <div className="container">
  
          <div className="section-title">
  
            <span>WHY CHOOSE ROAMIFY</span>
  
            <h2>Travel Smarter With Roamify</h2>
  
            <p>
              Experience seamless flight booking with intelligent technology,
              trusted airline partners, and unbeatable prices.
            </p>
  
          </div>
  
          <div className="why-grid">
  
            {features.map((item, index) => (
  
              <div
                className="why-card"
                key={index}
              >
  
                <div className="why-icon">
  
                  {item.icon}
  
                </div>
  
                <h3>{item.title}</h3>
  
                <p>{item.text}</p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default HowItWorks;