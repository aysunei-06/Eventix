import { useEffect, useState } from "react";
import styles from "./Home.module.css";

import Navbar from "../../components/Navbar/Navbar";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import CategorySection from "../../components/CategorySection/CategorySection";
import EventSection from "../../components/EventSection/EventSection";
import PopularVenues from "../../components/PopularVenues/PopularVenues";
import Footer from "../../components/Footer/Footer";

import eventService from "../../services/eventService";

export default function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await eventService.getAll();
      setEvents(data);
    } catch (error) {
      console.error("Failed to load events:", error);
    }
  };

  return (
    <div className={styles.home}>
      <Navbar />

      <HeroBanner />

      <CategorySection />

      <EventSection
        title="Featured Events"
        subtitle="Discover the most popular events happening right now."
        events={events.slice(0, 4)}
      />

      <EventSection
        title="Upcoming Events"
        subtitle="Don't miss what's coming next."
        events={events.slice(4, 8)}
      />

      <PopularVenues />

      <Footer />
    </div>
  );
}