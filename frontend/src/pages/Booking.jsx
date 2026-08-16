import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFlights } from "../context/FlightContext";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { FaPlane, FaCheckCircle, FaArrowLeft, FaRegCreditCard, FaUser, FaEnvelope, FaPhone, FaPassport } from "react-icons/fa";
import "../styles/booking.css";

function Booking() {
  const { selectedFlight, searchParams, outboundFlight, returnFlight } = useFlights();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    passport: "",
    gender: "male"
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [pnr, setPnr] = useState("");

  if (!selectedFlight) {
    return (
      <>
        <Navbar />
        <div className="booking-empty-state">
          <h2>No Flight Selected</h2>
          <p>Please search for a flight on the home page and select one to proceed with booking.</p>
          <Link to="/" className="home-btn">
            <FaArrowLeft style={{ marginRight: "8px" }} /> Back to Flight Search
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const { departure_id, arrival_id } = searchParams || {};
  const price = selectedFlight?.isMultiCity
    ? selectedFlight.totalPrice
    : (returnFlight?.price || selectedFlight?.price || 0);

  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return { time: "N/A", date: "" };
    
    if (dateTimeStr.toUpperCase().includes("AM") || dateTimeStr.toUpperCase().includes("PM")) {
      const parts = dateTimeStr.split(" ");
      if (parts.length >= 3) {
        return {
          time: `${parts[1]} ${parts[2]}`,
          date: parts[0]
        };
      }
      return { time: dateTimeStr, date: "" };
    }

    try {
      const parts = dateTimeStr.split(" ");
      if (parts.length < 2) return { time: dateTimeStr, date: "" };
      
      const [datePart, timePart] = parts;
      const [year, month, day] = datePart.split("-").map(Number);
      const [hours, minutes] = timePart.split(":").map(Number);
      
      const dateObj = new Date(year, month - 1, day, hours, minutes);
      
      const timeFormatted = dateObj.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
      
      const dateFormatted = dateObj.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short"
      });
      
      return { time: timeFormatted, date: dateFormatted };
    } catch (error) {
      return { time: dateTimeStr, date: "" };
    }
  };

  const formatDuration = (mins) => {
    if (!mins) return "Direct";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const getLegDetails = (flightObj, isRet, depId = departure_id, arrId = arrival_id) => {
    if (!flightObj || !flightObj.flights || flightObj.flights.length === 0) return null;
    const leg = flightObj.flights;
    const first = leg[0];
    const last = leg[leg.length - 1];
    
    return {
      airline: first.airline || "Airline",
      flightNum: first.flight_number || "",
      logo: first.airline_logo || flightObj.airline_logo || "https://www.gstatic.com/flights/airline_logos/70px/multi.png",
      depTimeInfo: formatDateTime(first.departure_airport?.time || first.departure_time || first.dep_time),
      arrTimeInfo: formatDateTime(last.arrival_airport?.time || last.arrival_time || last.arr_time),
      depCode: first.departure_airport?.code || first.departure_airport?.airport_code || first.departure_airport?.id || first.departure_code || depId,
      arrCode: last.arrival_airport?.code || last.arrival_airport?.airport_code || last.arrival_airport?.id || last.arrival_code || arrId,
      durationText: leg.length === 1
        ? (first.duration?.text || `${first.duration?.raw || 0} min`)
        : formatDuration(leg.reduce((sum, f) => sum + (f.duration?.raw || 0), 0)),
      stops: leg.length - 1,
    };
  };

  const departFlightObj = outboundFlight || selectedFlight;
  const returnFlightObj = returnFlight;

  const outDetails = !selectedFlight?.isMultiCity ? getLegDetails(departFlightObj, false) : null;
  const retDetails = !selectedFlight?.isMultiCity ? getLegDetails(returnFlightObj, true) : null;

  const mcDetails = selectedFlight?.isMultiCity
    ? selectedFlight.flights.map((f, idx) => {
        const legParam = searchParams?.legs?.[idx];
        return getLegDetails(f, false, legParam?.departure_id, legParam?.arrival_id);
      }).filter(Boolean)
    : [];

  // Price calculations
  const displayPrice = typeof price === "number" ? price : 0;
  const baseFare = Math.round(displayPrice * 0.85);
  const taxes = Math.round(displayPrice * 0.15);
  const total = displayPrice;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mockPnr = "RM-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const outboundDetails = outDetails ? {
      airline: outDetails.airline,
      flightNum: outDetails.flightNum,
      depCode: outDetails.depCode,
      arrCode: outDetails.arrCode,
      depTimeInfo: outDetails.depTimeInfo,
      arrTimeInfo: outDetails.arrTimeInfo
    } : null;

    const returnDetails = retDetails ? {
      airline: retDetails.airline,
      flightNum: retDetails.flightNum,
      depCode: retDetails.depCode,
      arrCode: retDetails.arrCode,
      depTimeInfo: retDetails.depTimeInfo,
      arrTimeInfo: retDetails.arrTimeInfo
    } : null;

    const multiCityDetails = mcDetails.map((details) => ({
      airline: details.airline,
      flightNum: details.flightNum,
      depCode: details.depCode,
      arrCode: details.arrCode,
      depTimeInfo: details.depTimeInfo,
      arrTimeInfo: details.arrTimeInfo
    }));

    try {
      const response = await fetch("http://localhost:5001/api/bookings/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          pnr: mockPnr,
          passenger: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            passport: formData.passport,
            gender: formData.gender
          },
          flightSummary: selectedFlight?.isMultiCity ? {
            isMultiCity: true,
            flights: multiCityDetails
          } : {
            outbound: outboundDetails,
            return: returnDetails
          },
          priceDetails: {
            baseFare,
            taxes,
            total
          }
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setPnr(mockPnr);
        setIsSuccess(true);
      } else {
        alert(data.message || "Failed to confirm booking.");
      }
    } catch (err) {
      console.error("Booking API Error:", err);
      // Fallback: still show PNR success on client if backend is down
      setPnr(mockPnr);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <>
        <Navbar />
        <div className="booking-success-state">
          <div className="success-icon-container">
            <FaCheckCircle />
          </div>
          <h2>Booking Confirmed!</h2>
          <p>Thank you for choosing Roamify. Your flight booking has been successfully processed.</p>
          
          <div className="pnr-box">
            <span>Booking Reference (PNR)</span>
            <strong>{pnr}</strong>
          </div>

          <div style={{ textAlign: "left", padding: "10px 0", borderTop: "1px solid var(--border)" }}>
            <h4 style={{ margin: "0 0 10px 0", color: "var(--text-h)" }}>Booking Details</h4>
            <p style={{ margin: "4px 0", fontSize: "0.9rem" }}><strong>Passenger:</strong> {formData.fullName}</p>
            <p style={{ margin: "4px 0", fontSize: "0.9rem" }}><strong>Email:</strong> {formData.email}</p>
            <p style={{ margin: "4px 0", fontSize: "0.9rem" }}><strong>Flight:</strong> {outDetails?.airline || "Airline"} ({outDetails?.flightNum || "N/A"})</p>
            <p style={{ margin: "4px 0", fontSize: "0.9rem" }}><strong>Route:</strong> {departure_id} to {arrival_id}</p>
          </div>

          <div className="success-actions">
            <Link to="/" className="home-btn">
              Back to Home
            </Link>
            <button className="secondary-btn" onClick={() => window.print()}>
              Print Ticket
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="booking-page">
        <div className="booking-header">
          <Link to="/" style={{ color: "var(--accent)", textDecoration: "none", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "15px" }}>
            <FaArrowLeft /> Back to Search Results
          </Link>
          <h1>Complete Your Booking</h1>
          <p>Please enter passenger information and payment details to secure your ticket.</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-container">
          {/* Main content - forms */}
          <div className="booking-main">
            {/* Flight Summary Card */}
            <div className="booking-card-wrapper">
              <h3>Flight Summary</h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {selectedFlight?.isMultiCity ? (
                  mcDetails.map((details, idx) => (
                    <div
                      key={idx}
                      className="booking-flight-summary"
                      style={idx > 0 ? { borderTop: "1px dashed var(--border)", paddingTop: "20px", marginTop: "4px" } : {}}
                    >
                      <div className="booking-airline">
                        <img 
                          src={details.logo} 
                          alt={details.airline} 
                          className="booking-airline-logo"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://www.gstatic.com/flights/airline_logos/70px/multi.png";
                          }}
                        />
                        <div className="booking-airline-info">
                          <span className="booking-airline-name">{details.airline}</span>
                          <span className="booking-flight-no">{details.flightNum}</span>
                        </div>
                      </div>

                      <div className="booking-route-details">
                        <div className="booking-route-node">
                          <h4>{details.depTimeInfo.time}</h4>
                          <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{details.depTimeInfo.date}</span>
                          <p>{details.depCode}</p>
                        </div>

                        <div className="booking-route-line">
                          <span className="duration">{details.durationText}</span>
                          <div className="line">
                            <FaPlane className="plane-icon" />
                          </div>
                          <span className={`stops ${details.stops === 0 ? "non-stop" : "has-stops"}`}>
                            {details.stops === 0 ? "Non-stop" : `${details.stops} Stop${details.stops > 1 ? "s" : ""}`}
                          </span>
                        </div>

                        <div className="booking-route-node">
                          <h4>{details.arrTimeInfo.time}</h4>
                          <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{details.arrTimeInfo.date}</span>
                          <p>{details.arrCode}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    {/* Outbound Leg */}
                    {outDetails && (
                      <div className="booking-flight-summary">
                        <div className="booking-airline">
                          <img 
                            src={outDetails.logo} 
                            alt={outDetails.airline} 
                            className="booking-airline-logo"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "https://www.gstatic.com/flights/airline_logos/70px/multi.png";
                            }}
                          />
                          <div className="booking-airline-info">
                            <span className="booking-airline-name">{outDetails.airline}</span>
                            <span className="booking-flight-no">{outDetails.flightNum}</span>
                          </div>
                        </div>

                        <div className="booking-route-details">
                          <div className="booking-route-node">
                            <h4>{outDetails.depTimeInfo.time}</h4>
                            <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{outDetails.depTimeInfo.date}</span>
                            <p>{outDetails.depCode}</p>
                          </div>

                          <div className="booking-route-line">
                            <span className="duration">{outDetails.durationText}</span>
                            <div className="line">
                              <FaPlane className="plane-icon" />
                            </div>
                            <span className={`stops ${outDetails.stops === 0 ? "non-stop" : "has-stops"}`}>
                              {outDetails.stops === 0 ? "Non-stop" : `${outDetails.stops} Stop${outDetails.stops > 1 ? "s" : ""}`}
                            </span>
                          </div>

                          <div className="booking-route-node">
                            <h4>{outDetails.arrTimeInfo.time}</h4>
                            <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{outDetails.arrTimeInfo.date}</span>
                            <p>{outDetails.arrCode}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Return Leg */}
                    {retDetails && (
                      <div className="booking-flight-summary" style={{ borderTop: "1px dashed var(--border)", paddingTop: "20px", marginTop: "4px" }}>
                        <div className="booking-airline">
                          <img 
                            src={retDetails.logo} 
                            alt={retDetails.airline} 
                            className="booking-airline-logo"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "https://www.gstatic.com/flights/airline_logos/70px/multi.png";
                            }}
                          />
                          <div className="booking-airline-info">
                            <span className="booking-airline-name">{retDetails.airline}</span>
                            <span className="booking-flight-no">{retDetails.flightNum}</span>
                          </div>
                        </div>

                        <div className="booking-route-details">
                          <div className="booking-route-node">
                            <h4>{retDetails.depTimeInfo.time}</h4>
                            <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{retDetails.depTimeInfo.date}</span>
                            <p>{retDetails.depCode}</p>
                          </div>

                          <div className="booking-route-line">
                            <span className="duration">{retDetails.durationText}</span>
                            <div className="line">
                              <FaPlane className="plane-icon" style={{ transform: "rotate(270deg)" }} />
                            </div>
                            <span className={`stops ${retDetails.stops === 0 ? "non-stop" : "has-stops"}`}>
                              {retDetails.stops === 0 ? "Non-stop" : `${retDetails.stops} Stop${retDetails.stops > 1 ? "s" : ""}`}
                            </span>
                          </div>

                          <div className="booking-route-node">
                            <h4>{retDetails.arrTimeInfo.time}</h4>
                            <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>{retDetails.arrTimeInfo.date}</span>
                            <p>{retDetails.arrCode}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Passenger Info Form */}
            <div className="booking-card-wrapper">
              <h3>Passenger Details</h3>
              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="fullName">Full Name (as in Passport)</label>
                  <div style={{ position: "relative" }}>
                    <FaUser style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text)" }} />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="e.g. John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      style={{ paddingLeft: "40px", width: "100%", boxSizing: "border-box" }}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <div style={{ position: "relative" }}>
                    <FaEnvelope style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text)" }} />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="e.g. johndoe@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={{ paddingLeft: "40px", width: "100%", boxSizing: "border-box" }}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <div style={{ position: "relative" }}>
                    <FaPhone style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text)" }} />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      style={{ paddingLeft: "40px", width: "100%", boxSizing: "border-box" }}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="passport">Passport Number</label>
                  <div style={{ position: "relative" }}>
                    <FaPassport style={{ position: "absolute", left: "14px", top: "14px", color: "var(--text)" }} />
                    <input
                      id="passport"
                      name="passport"
                      type="text"
                      placeholder="e.g. A1234567"
                      value={formData.passport}
                      onChange={handleInputChange}
                      style={{ paddingLeft: "40px", width: "100%", boxSizing: "border-box" }}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    style={{ width: "100%" }}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Info Removed - Directly Confirm Booking */}
          </div>

          {/* Right Column - Price Summary */}
          <div className="booking-sidebar">
            <div className="booking-card-wrapper price-card">
              <h3>Price Details</h3>
              <div className="price-row">
                <span>Base Fare</span>
                <span>₹{baseFare.toLocaleString("en-IN")}</span>
              </div>
              <div className="price-row">
                <span>Taxes & Fees</span>
                <span>₹{taxes.toLocaleString("en-IN")}</span>
              </div>
              <div className="price-row total">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <button
                type="submit"
                className="confirm-booking-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner" style={{ width: "16px", height: "16px", borderWidth: "2px", margin: "0" }}></span>
                    Confirming Booking...
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Booking;
