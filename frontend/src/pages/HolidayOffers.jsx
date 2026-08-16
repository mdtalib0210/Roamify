import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import HolidayHero from "../components/holiday/HolidayHero";
import HolidayCategories from "../components/holiday/HolidayCategories";
import HolidayFeaturedDeals from "../components/holiday/HolidayFeaturedDeals";
import BookingGuide from "../components/holiday/BookingGuide";
import HolidayDestinations from "../components/holiday/HolidayDestinations";
import TravelTips from "../components/holiday/TravelTips";
import Newsletter from "../components/home/Newsletter";

import "../styles/holiday.css";

function HolidayOffers() {

    return (

        <>

            <Navbar />

            <HolidayHero />

            <HolidayCategories />

            <HolidayFeaturedDeals />

            <BookingGuide />

            <HolidayDestinations />

            <TravelTips />

            <Newsletter />

            <Footer />

        </>

    );

}

export default HolidayOffers;