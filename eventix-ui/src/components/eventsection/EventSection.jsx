import { Link } from "react-router-dom";
import styles from "./EventSection.module.css";
import EventCard from "../EventCard/EventCard";

export default function EventSection({
  title = "Upcoming Events",
  subtitle,
  events = [],
  viewAllLink = "/events",
}) {
  return (
    <section className={styles.section}>
      {/* Background ambient light effects */}
      <div className={styles.ambientGlowTop} aria-hidden="true" />
      <div className={styles.ambientGlowBottom} aria-hidden="true" />

      <div className={`container ${styles.container}`}>
        <header className={styles.header}>
          <div className={styles.titleWrapper}>
            <span className={styles.badge}>Curated Selection</span>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>

          <Link to={viewAllLink} className={styles.viewAllBtn}>
            <span>View All</span>
            <svg
              className={styles.arrowIcon}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </header>

        {events && events.length > 0 ? (
          <div className={styles.grid}>
            {events.map((event) => (
              <div key={event.id} className={styles.cardWrapper}>
                <EventCard
                  id={event.id}
                  name={event.name}
                  startDate={event.startDate}
                  venueName={event.venueName}
                  minPrice={event.minPrice}
                  posterUrl={event.posterUrl}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No events found at the moment. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}