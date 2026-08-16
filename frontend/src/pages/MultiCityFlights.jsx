import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import MultiCityHero from "../components/multiCity/MultiCityHero";
import RouteCards from "../components/multiCity/RouteCards";
import TravelTips from "../components/multiCity/TravelTips";
import MultiCityFAQ from "../components/multiCity/MultiCityFAQ";
import MultiCityCTA from "../components/multiCity/MultiCityCTA";
import MultiCityFeatures from "../components/multiCity/MultiCityFeatures";

import SearchBox from "../components/home/SearchBox";
import FlightResults from "../components/home/FlightResults";
import { useFlights } from "../context/FlightContext";

import "../styles/multiCity.css";

function MultiCityFlights() {
  const { flights, returnFlights, isLoading, error, searchParams, searchFlights } = useFlights();

  return (
    <>
      <Navbar />

      <MultiCityHero />

      <SearchBox onSearch={searchFlights} isLoading={isLoading} defaultTripType="multicity" />

      {(isLoading || error || flights || (searchParams?.trip_type === "multicity")) && (
        <FlightResults
          results={flights}
          returnResults={returnFlights}
          isLoading={isLoading}
          error={error}
          searchParams={searchParams}
        />
      )}

      <RouteCards />

      <MultiCityFeatures />

      <TravelTips />

      <MultiCityFAQ />

      <MultiCityCTA />

      <Footer />
    </>
  );
}

export default MultiCityFlights;