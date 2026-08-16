import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/destinations/Hero";
import RegionTabs from "../components/destinations/RegionTabs";
import FeaturedDestinations from "../components/destinations/FeaturedDestinations";
import DestinationSection from "../components/destinations/DestinationSection";
import TravelInspiration from "../components/destinations/TravelInspiration";
import TopExperiences from "../components/destinations/TopExperiences";

import {

usaData,

europeData,

asiaData

} from "../data/destinationsData";

import "../styles/destinations.css";

function Destinations() {
  return (
    <>
  <Navbar />

  <Hero />

  <RegionTabs />

  <FeaturedDestinations />

  <DestinationSection
    id="usa"
    title="USA"
    destinations={usaData}
  />

  <DestinationSection
    id="europe"
    title="Europe"
    destinations={europeData}
  />

  <DestinationSection
    id="asia"
    title="Asia"
    destinations={asiaData}
  />

<TravelInspiration />

<TopExperiences />


  <Footer />
</>
  );
}

export default Destinations;