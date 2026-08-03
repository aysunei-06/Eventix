import styles from "./PopularVenues.module.css";

import venue from "../../assets/images/venue.jpg";
import venue2 from "../../assets/images/venue2.jpg";
import venue3 from "../../assets/images/venue3.jpg";

const venues = [
  {
    id: 1,
    name: "Baku Crystal Hall",
    image: venue,
    address: "Baku, Azerbaijan",
    capacity: "25,000",
  },
  {
    id: 2,
    name: "Heydar Aliyev Palace",
    image: venue2,
    address: "Baku, Azerbaijan",
    capacity: "2,150",
  },
  {
    id: 3,
    name: "Baku Olympic Stadium",
    image: venue3,
    address: "Baku, Azerbaijan",
    capacity: "68,700",
  },
];

export default function PopularVenues() {
  return (
    <section className={styles.section}>
      <div className="container">

        <div className={styles.header}>
          <div>
            <h2>Popular Venues</h2>
            <p>Discover Azerbaijan's top event destinations.</p>
          </div>
        </div>

        <div className={styles.grid}>
          {venues.map((venue) => (
            <div
              key={venue.id}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={venue.image}
                  alt={venue.name}
                />

                <span className={styles.badge}>
                  ⭐ Popular
                </span>
              </div>

              <div className={styles.content}>

                <h3>{venue.name}</h3>

                <p>📍 {venue.address}</p>

                <p>🏟 Capacity: {venue.capacity}</p>

                <button>
                  Explore Venue
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}