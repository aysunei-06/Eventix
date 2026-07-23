import Navbar from "../../components/Navbar/Navbar";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategorySection from "../../components/CategorySection/CategorySection";
import EventSection from "../../components/EventSection/EventSection";
import { trendingEvents, upcomingEvents } from "../../data/events";

import concert1 from "../../assets/images/concert1.jpg";
import concert2 from "../../assets/images/concert2.jpg";
import theatre from "../../assets/images/theatre.jpg";
import sport from "../../assets/images/sport.jpg";
import festival from "../../assets/images/festival.jpg";
import comedy from "../../assets/images/comedy.jpg";
import PopularVenues from "../../components/PopularVenues/PopularVenues";
import Footer from "../../components/Footer/Footer";



export default function Home() {
  return (
   <>
    <Navbar />
    <HeroBanner />
    <SearchBar />
    <CategorySection />
    <EventSection
        title="Trending Events"
        events={trendingEvents}
    />
    <EventSection
        title="Upcoming Events"
        events={upcomingEvents}
    />
    <PopularVenues />
    <Footer />
   </>
  );
}