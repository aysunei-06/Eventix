import { Link } from "react-router-dom";

import styles from "./EventSection.module.css";
import EventCard from "../EventCard/EventCard";

export default function EventSection({ title, events }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2>{title}</h2>

          <Link to="/events" className={styles.viewAll}>
            View All →
          </Link>
        </div>

        <div className={styles.grid}>
          {events.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              name={event.name}
              startDate={event.startDate}
              venueName={event.venueName}
              minPrice={event.minPrice}
              posterUrl={event.posterUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}