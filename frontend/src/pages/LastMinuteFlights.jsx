import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import FlashDeals from "../components/lastMinute/FlashDeals";
import LastMinuteHero from "../components/lastMinute/LastMinuteHero";
import FlightResults from "../components/home/FlightResults";
import DestinationGrid from "../components/lastMinute/DestinationGrid";
import BookingWindow from "../components/lastMinute/BookingWindow";
import TravelTips from "../components/lastMinute/TravelTips";
import FAQ from "../components/lastMinute/FAQ";
import CTA from "../components/lastMinute/CTA";
import { useFlights } from "../context/FlightContext";

import "../styles/lastMinute.css";

function LastMinuteFlights() {
  const { flights, returnFlights, isLoading, error, searchParams, searchFlights } = useFlights();

  return (
    <>
      <Navbar />

      <LastMinuteHero onSearch={searchFlights} isLoading={isLoading} />

      {(isLoading || error || flights) && (
        <FlightResults
          results={flights}
          returnResults={returnFlights}
          isLoading={isLoading}
          error={error}
          searchParams={searchParams}
        />
      )}

      <FlashDeals />

      <DestinationGrid />

      <BookingWindow />

      <TravelTips />

      <FAQ />

      <CTA />

      <Footer />
    </>
  );
}

export default LastMinuteFlights;