import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Privacy from "../pages/Privacy";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Blogs from "../pages/Blogs";
import BlogPost from "../pages/BlogPost";
import AddBlog from "../pages/AddBlog";
import EditBlog from "../pages/EditBlog";
import LastMinuteFlights from "../pages/LastMinuteFlights";
import MultiCityFlights from "../pages/MultiCityFlights";
import Booking from "../pages/Booking";
import Destinations from "../pages/Destinations";

// New Pages
import CheapFlights from "../pages/CheapFlights";
import BusinessClass from "../pages/BusinessClass";
import PopularRoutes from "../pages/PopularRoutes";
import HolidayOffers from "../pages/HolidayOffers";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="/privacy" element={<Privacy />} />

      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/add-blog" element={<AddBlog />} />
      <Route path="/edit-blog/:slug" element={<EditBlog />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* New Routes */}
      <Route path="/cheap-flights" element={<CheapFlights />} />
      <Route path="/business-class" element={<BusinessClass />} />
      <Route path="/popular-routes" element={<PopularRoutes />} />

      <Route path="*" element={<Navigate to="/" />} />
      <Route path="/last-minute" element={<LastMinuteFlights />} />
      <Route path="/multi-city" element={<MultiCityFlights />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/holiday-offers" element={<HolidayOffers />} />
      <Route path="/destinations" element={<Destinations />} />
    </Routes>
  );
}

export default AppRoutes;