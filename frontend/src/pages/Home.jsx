import React from "react";
import { useFlights } from "../context/FlightContext";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/home/Hero";
import SearchBox from "../components/home/SearchBox";
import FlightResults from "../components/home/FlightResults";
import TrustStrip from "../components/home/TrustStrip";
import Destinations from "../components/home/Destinations";
import Deals from "../components/home/Deals";
import HowItWorks from "../components/home/HowItWorks";
import AirlinePartners from "../components/home/AirlinePartners";
import Newsletter from "../components/home/Newsletter";

function Home() {
  const { flights, returnFlights, isLoading, error, searchParams, searchFlights } = useFlights();

  return (
    <div className="home-page">
      <Navbar />

      <Hero />

      <SearchBox onSearch={searchFlights} isLoading={isLoading} />

      {(isLoading || error || flights) && (
        <FlightResults
          results={flights}
          returnResults={returnFlights}
          isLoading={isLoading}
          error={error}
          searchParams={searchParams}
        />
      )}

      <TrustStrip />

      <Destinations />
      <Deals />
      <HowItWorks />

      <AirlinePartners />

      <Newsletter />

      <Footer />
    </div>
  );
}

export default Home;