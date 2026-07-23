import { useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import styles from "./EventDetail.module.css";

import { allEvents } from "../../data/events";

export default function EventDetail() {
  const { id } = useParams();

  const event = allEvents.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <>
        <Navbar />

        <div
          className="container"
          style={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
          }}
        >
          <h1>Event not found</h1>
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
          <div className={styles.wrapper}>

            <div className={styles.imageSide}>
              <img src={event.image} alt={event.title} />
            </div>

            <div className={styles.infoSide}>

              <span className={styles.category}>
                {event.category}
              </span>

              <h1>{event.title}</h1>

              <div className={styles.meta}>
                <p>📅 {event.date}</p>
                <p>📍 {event.venue}</p>
                <p>🎫 From {event.price} AZN</p>
              </div>

              <p className={styles.description}>
                {event.description}
              </p>

              <div className={styles.buttons}>
                <button className={styles.buy}>
                  Buy Ticket
                </button>

                <button className={styles.favorite}>
                  ❤ Favorite
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}