import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import eventService from "../../services/eventService";

import styles from "./EventDetail.module.css";
import { getEventImage } from "../../utils/eventImages";


export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    try {
      const data = await eventService.getById(id);
      setEvent(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
          }}
        >
          Loading...
        </div>

        <Footer />
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Navbar />

        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
          }}
        >
          Event not found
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
              <img
                src={
                  event.posterUrl
                    ? event.posterUrl.startsWith("http")
                      ? event.posterUrl
                      : `https://localhost:7192${event.posterUrl}`
                    : getEventImage({ name: event.name })
                }
                alt={event.name}
              />
            </div>

            <div className={styles.infoSide}>

              <span className={styles.category}>
                {event.category}
              </span>

              <h1>{event.name}</h1>

              <div className={styles.meta}>
                <p>
                  📅{" "}
                  {new Date(event.startDate).toLocaleDateString()}
                </p>

                <p>📍 {event.venue}</p>

                <p>🎫 From {event.minPrice} AZN</p>
              </div>

              <p className={styles.description}>
                {event.description}
              </p>

              <div className={styles.buttons}>

                <button
                  className={styles.buy}
                  onClick={() => navigate(`/events/${event.id}/seats`)}
                >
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