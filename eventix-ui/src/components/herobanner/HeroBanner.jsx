import styles from "./HeroBanner.module.css";
import heroImage from "../../assets/images/hero.jpg";

export default function HeroBanner() {
  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className={styles.overlay}></div>

      <div className={`container ${styles.content}`}>
        <span className={styles.badge}>🎟️ EVENTIX</span>

        <h1>
          Discover Amazing
          <br />
          Live Events
        </h1>

        <p>
          Book tickets for concerts, theatre, sports, comedy and festivals.
          Discover unforgettable experiences across Azerbaijan in just a few clicks.
        </p>

        <div className={styles.info}>
          <div>
            <h3>500+</h3>
            <span>Events</span>
          </div>

          <div>
            <h3>50K+</h3>
            <span>Tickets Sold</span>
          </div>

          <div>
            <h3>100+</h3>
            <span>Venues</span>
          </div>
        </div>

        <div className={styles.buttons}>
          <button className={styles.primary}>
            Explore Events
          </button>

          <button className={styles.secondary}>
            Buy Ticket
          </button>
        </div>
      </div>
    </section>
  );
}