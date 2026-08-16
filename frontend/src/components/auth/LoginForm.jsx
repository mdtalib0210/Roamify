import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";

function LoginForm() {
  const navigate = useNavigate();

  // Form ka data store karne ke liye state
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Jab user type karega toh state update hogi
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Login button click hone par API hit karna
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful!");
        
        // User ka data local storage mein save kar rahe hain taaki site ko yaad rahe user logged in hai
        localStorage.setItem("user", JSON.stringify(data.user));
        
        navigate("/"); // Login hone ke baad seedha Home page par bhej do
      } else {
        alert(data.message || "Invalid Email or Password!");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("Server error, please try again later.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <div className="auth-overlay"></div>
        <div className="auth-content">
          <h1>✈ Roamify</h1>
          <h2>Discover Your Next Adventure</h2>
          <div className="feature-list">
            <div className="feature-item">✈ Compare Flights Across Airlines</div>
            <div className="feature-item">💰 Exclusive Travel Deals</div>
            <div className="feature-item">🔒 Secure Booking Experience</div>
            <div className="feature-item">🎧 24/7 Travel Support</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Welcome Back</h2>
          <p>Login to continue your journey.</p>

          <form onSubmit={handleSubmit}>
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

            <button type="submit" className="primary-btn">
              Login
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          {/* Google login abhi dummy hai */}
          <button type="button" className="social-btn">
            Continue with Google
          </button>

          <p className="switch-link">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;