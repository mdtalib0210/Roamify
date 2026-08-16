import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock
  } from "react-icons/fa";
  
  import "../../styles/contact.css";
  
  function ContactSidebar() {
  
    return (
  
      <div className="contact-sidebar">
  
        <div className="info-card">
  
          <FaPhoneAlt className="info-icon"/>
  
          <h3>Call Us</h3>
  
          <p>+1 8554094190</p>
  
        </div>
  
        <div className="info-card">
  
          <FaEnvelope className="info-icon"/>
  
          <h3>Email</h3>
  
          <p>support@roamifyllc.com</p>
  
        </div>
  
        <div className="info-card">
  
          <FaMapMarkerAlt className="info-icon"/>
  
          <h3>Office</h3>
  
          <p>
  
            Roamify Headquarters
  
            <br />
  
            5830 E 2nd St, Ste 7000 #27295, Casper, WY 82609, US
  
            <br />
  
            US
  
          </p>
  
        </div>
  
        <div className="info-card">
  
          <FaClock className="info-icon"/>
  
          <h3>Working Hours</h3>
  
          <p>
  
            Monday - Friday
  
            <br />
  
            9:00 AM - 6:00 PM
  
            <br />
  
            Emergency Support 24/7
  
          </p>
  
        </div>
  
      </div>
  
    );
  
  }
  
  export default ContactSidebar;