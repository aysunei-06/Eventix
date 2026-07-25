import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import EventSection from "../../components/EventSection/EventSection";

import eventService from "../../services/eventService";

import styles from "./Events.module.css";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    let data = [...events];

    if (search) {
      data = data.filter((event) =>
        event.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    switch (sort) {
      case "priceLow":
        data.sort((a, b) => a.price - b.price);
        break;

      case "priceHigh":
        data.sort((a, b) => b.price - a.price);
        break;

      case "name":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    setFilteredEvents(data);
  }, [events, search, sort]);

  const loadEvents = async () => {
    try {
      const data = await eventService.getAll();

      setEvents(data);
      setFilteredEvents(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className={styles.loading}>
          Loading events...
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">
          <h1>Discover Events</h1>

          <p>
            Find concerts, sports, theatre, festivals and comedy events.
          </p>
        </div>
      </section>

      <section className={styles.filterSection}>
        <div className="container">
          <div className={styles.filters}>
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>

              <option value="priceLow">
                Price: Low → High
              </option>

              <option value="priceHigh">
                Price: High → Low
              </option>

              <option value="name">
                A → Z
              </option>
            </select>
          </div>
        </div>
      </section>

      {filteredEvents.length === 0 ? (
        <div className={styles.empty}>
          <h2>No Events Found</h2>

          <p>
            Try another search.
          </p>
        </div>
      ) : (
        <EventSection
          title={`${filteredEvents.length} Events`}
          events={filteredEvents}
        />
      )}

      <Footer />
    </>
  );
}