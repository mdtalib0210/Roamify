import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/navbar.css";

import logo from "../../assets/logo/roamify-logo2.png";

import {
  FaPlaneDeparture,
  FaClock,
  FaRoute,
  FaCrown,
  FaRegCalendarCheck,
  FaGlobeAmericas,
  FaMapMarkedAlt,
  FaTags,
  FaChevronDown,
  FaRegNewspaper,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaHeart,
  FaSuitcaseRolling,
  FaUserEdit,
} from "react-icons/fa";

function Navbar() {
  const [isFlightsOpen, setIsFlightsOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [isDealsOpen, setIsDealsOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  /* Temporary until backend is ready */
  const isLoggedIn = true;
  const user = {
    firstName: "Adarsh",
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* ---------------- Logo ---------------- */}
        <Link to="/" className="logo">
          <img src={logo} alt="Roamify" className="logo-image" />
          <span className="logo-text">
            <span className="logo-white">ROAM</span>
            <span className="logo-orange">IFY</span>
          </span>
        </Link>

        {/* ---------------- Navigation ---------------- */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

          {/* ================= Flights ================= */}
          <div
            className="dropdown-wrapper"
            onMouseEnter={() => setIsFlightsOpen(true)}
            onMouseLeave={() => setIsFlightsOpen(false)}
          >
            <button className="dropdown-trigger">
              Flights
              <FaChevronDown className="dropdown-icon" />
            </button>
            {isFlightsOpen && (
              <div className="mega-menu">
                <div className="mega-menu-grid">
                  <Link to="/cheap-flights" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaPlaneDeparture />
                    </div>
                    <div>
                      <h4>Cheap Flights</h4>
                      <p>Find the best budget airfare deals.</p>
                    </div>
                  </Link>
                  <Link to="/last-minute" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaClock />
                    </div>
                    <div>
                      <h4>Last Minute Flights</h4>
                      <p>Grab exclusive last-minute fares.</p>
                    </div>
                  </Link>
                  <Link to="/multi-city" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaRoute />
                    </div>
                    <div>
                      <h4>Multi-City Flights</h4>
                      <p>Book multiple destinations in one journey.</p>
                    </div>
                  </Link>
                  <Link to="/business-class" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaCrown />
                    </div>
                    <div>
                      <h4>Business Class</h4>
                      <p>Premium cabins with luxury comfort.</p>
                    </div>
                  </Link>
                  <Link to="/flight-status" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaRegCalendarCheck />
                    </div>
                    <div>
                      <h4>Flight Status</h4>
                      <p>Track arrivals and departures in real time.</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* ================= Destinations ================= */}
          <div
            className="dropdown-wrapper"
            onMouseEnter={() => setIsDestinationsOpen(true)}
            onMouseLeave={() => setIsDestinationsOpen(false)}
          >
            <button className="dropdown-trigger">
              Destinations
              <FaChevronDown className="dropdown-icon" />
            </button>
            {isDestinationsOpen && (
              <div className="mega-menu">
                <div className="mega-menu-grid">
                  <Link to="/destinations" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaGlobeAmericas />
                    </div>
                    <div>
                      <h4>Explore Destinations</h4>
                      <p>Browse cities, countries and continents.</p>
                    </div>
                  </Link>
                  <Link to="/popular-routes" className="mega-menu-item">
                    <div className="menu-icon-box">
                      <FaMapMarkedAlt />
                    </div>
                    <div>
                      <h4>Popular Routes</h4>
                      <p>Discover the world's favourite flight routes.</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* ================= Blog ================= */}
          <Link to="/blogs">Blog</Link>

          <Link to="/contact">Contact</Link>
        </div>

        {/* ================= Right Side ================= */}
        <div className="nav-actions">
          <div
            className="dropdown-wrapper"
            onMouseEnter={() => setIsDealsOpen(true)}
            onMouseLeave={() => setIsDealsOpen(false)}
          >
            <button className="explore-btn">
              Explore Deals
              <FaChevronDown className="dropdown-icon" />
            </button>
            {isDealsOpen && (
              <div className="deals-menu">
                <Link to="/holiday-offers" className="mega-menu-item">
                  <div className="menu-icon-box">
                    <FaTags />
                  </div>
                  <div>
                    <h4>Holiday Offers</h4>
                    <p>Discover festive and seasonal travel deals.</p>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* ================= Login / User ================= */}
          {!isLoggedIn ? (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">
                Login
              </Link>
              <Link to="/register" className="register-btn">
                Register
              </Link>
            </div>
          ) : (
            <div
              className="user-dropdown"
              onMouseEnter={() => setIsUserOpen(true)}
              onMouseLeave={() => setIsUserOpen(false)}
            >
              <button className="user-trigger">
                <div className="avatar-circle">{user.firstName.charAt(0)}</div>
                <div className="user-info">
                  <small>Welcome back</small>
                  <span>{user.firstName}</span>
                </div>
                <FaChevronDown />
              </button>
              {isUserOpen && (
                <div className="user-menu">
                  <Link to="/dashboard">
                    <FaUserCircle />
                    Dashboard
                  </Link>
                  <Link to="/bookings">
                    <FaSuitcaseRolling />
                    My Bookings
                  </Link>
                  <Link to="/saved">
                    <FaHeart />
                    Saved Flights
                  </Link>
                  <Link to="/profile">
                    <FaUserEdit />
                    Profile
                  </Link>
                  <Link to="/settings">
                    <FaCog />
                    Settings
                  </Link>
                  <hr />
                  <Link to="/logout">
                    <FaSignOutAlt />
                    Logout
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;