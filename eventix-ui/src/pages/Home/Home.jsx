import Navbar from "../../components/Navbar/Navbar";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategorySection from "../../components/CategorySection/CategorySection";
import EventSection from "../../components/EventSection/EventSection";

import concert1 from "../../assets/images/concert1.jpg";
import concert2 from "../../assets/images/concert2.jpg";
import theatre from "../../assets/images/theatre.jpg";
import sport from "../../assets/images/sport.jpg";
import festival from "../../assets/images/festival.jpg";
import comedy from "../../assets/images/comedy.jpg";
import PopularVenues from "../../components/PopularVenues/PopularVenues";
import Footer from "../../components/Footer/Footer";

const trendingEvents = [
  {
    id: 1,
    image: concert1,
    title: "Imagine Dragons",
    date: "20 September 2026",
    venue: "Baku Crystal Hall",
    price: 35,
  },
  {
    id: 2,
    image: concert2,
    title: "Coldplay World Tour",
    date: "14 October 2026",
    venue: "Olympic Stadium",
    price: 60,
  },
  {
    id: 3,
    image: theatre,
    title: "Hamlet",
    date: "28 September 2026",
    venue: "State Theatre",
    price: 20,
  },
  {
    id: 4,
    image: sport,
    title: "Qarabag FK vs Neftchi",
    date: "6 October 2026",
    venue: "Tofiq Bahramov Stadium",
    price: 18,
  },
];

const upcomingEvents = [
  {
    id: 5,
    image: festival,
    title: "Summer Music Festival",
    date: "15 November 2026",
    venue: "Sea Breeze",
    price: 45,
  },
  {
    id: 6,
    image: comedy,
    title: "Stand Up Night",
    date: "22 November 2026",
    venue: "Baku Congress Center",
    price: 20,
  },
  {
    id: 7,
    image: concert1,
    title: "Adele Live",
    date: "10 December 2026",
    venue: "Baku Crystal Hall",
    price: 80,
  },
  {
    id: 8,
    image: theatre,
    title: "Romeo & Juliet",
    date: "18 December 2026",
    venue: "State Theatre",
    price: 25,
  },
];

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