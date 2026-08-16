import {
    FaPaperPlane,
    FaEnvelope,
    FaBell,
    FaPercent,
  } from "react-icons/fa";
  
  import "../../styles/home.css";
  
  function Newsletter() {
    return (
      <section className="newsletter-section">
  
        <div className="container">
  
          <div className="newsletter-card">
  
            <div className="newsletter-left">
  
              <span className="newsletter-badge">
                ✈ STAY UPDATED
              </span>
  
              <h2>
                Never Miss The Best Flight Deals
              </h2>
  
              <p>
                Subscribe to receive exclusive travel offers,
                flash sales, destination inspiration and price
                alerts directly in your inbox.
              </p>
  
              <div className="newsletter-features">
  
                <div>
  
                  <FaPercent />
  
                  <span>Exclusive Discounts</span>
  
                </div>
  
                <div>
  
                  <FaBell />
  
                  <span>Instant Price Alerts</span>
  
                </div>
  
                <div>
  
                  <FaPaperPlane />
  
                  <span>Weekly Travel Inspiration</span>
  
                </div>
  
              </div>
  
            </div>
  
            <div className="newsletter-right">
  
              <div className="newsletter-form">
  
                <FaEnvelope className="mail-icon" />
  
                <input
                  type="email"
                  placeholder="Enter your email address"
                />
  
                <button>
  
                  Subscribe
  
                </button>
  
              </div>
  
              <p className="newsletter-note">
  
                Join <strong>50,000+</strong> travellers already
                receiving exclusive flight deals.
  
              </p>
  
            </div>
  
          </div>
  
        </div>
  
      </section>
    );
  }
  
  export default Newsletter;