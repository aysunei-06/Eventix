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
  },
  {
    id: 2,
    name: "Heydar Aliyev Palace",
    image: venue2,
    address: "Baku, Azerbaijan",
  },
  {
    id: 3,
    name: "Baku Olympic Stadium",
    image: venue3,
    address: "Baku, Azerbaijan",
  },
];

export default function PopularVenues() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2>Popular Venues</h2>
        </div>

        <div className={styles.grid}>
          {venues.map((venue) => (
            <div key={venue.id} className={styles.card}>
              <img src={venue.image} alt={venue.name} />

              <div className={styles.content}>
                <h3>{venue.name}</h3>
                <p>{venue.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}