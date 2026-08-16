import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";

function RegisterForm() {
  const navigate = useNavigate();
  
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password matching validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Backend ko sirf 3 cheezein bhej rahe hain
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful!");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Server error, please try again later.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <div className="auth-overlay"></div>
        <div className="auth-content">
          <h1>✈ Roamify</h1>
          <h2>Start Your Next Adventure</h2>
          <div className="feature-list">
            <div className="feature-item">✈ Explore Destinations Worldwide</div>
            <div className="feature-item">💰 Save With Exclusive Deals</div>
            <div className="feature-item">🔒 Safe & Secure Payments</div>
            <div className="feature-item">⭐ Trusted By Thousands</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Create Account</h2>
          <p>Join Roamify today.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
            />

            <button type="submit" className="primary-btn">
              Register
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          {/* Yeh Google wala abhi dummy rahega jab tak iska backend setup nahi karti */}
          <button type="button" className="social-btn">
            Continue with Google
          </button>

          <p className="switch-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;