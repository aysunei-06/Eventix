import { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import EventSection from "../../components/EventSection/EventSection";

import { allEvents } from "../../data/events";

import styles from "./Events.module.css";

export default function Events() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredEvents = allEvents
    .filter((event) => {
      const matchesSearch = event.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || event.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sort) {
        case "priceLow":
          return a.price - b.price;

        case "priceHigh":
          return b.price - a.price;

        case "name":
          return a.title.localeCompare(b.title);

        default:
          return 0;
      }
    });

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
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Concert">Concert</option>
              <option value="Theatre">Theatre</option>
              <option value="Sport">Sport</option>
              <option value="Festival">Festival</option>
              <option value="Comedy">Comedy</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="priceLow">Price: Low → High</option>
              <option value="priceHigh">Price: High → Low</option>
              <option value="name">A → Z</option>
            </select>
          </div>
        </div>
      </section>

      {filteredEvents.length === 0 ? (
        <div className={styles.empty}>
          <h2>No Events Found</h2>

          <p>Try another search or choose a different category.</p>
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