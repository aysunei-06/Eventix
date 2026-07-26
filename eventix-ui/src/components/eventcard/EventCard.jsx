import { Link } from "react-router-dom";
import styles from "./EventCard.module.css";
import { getEventImage } from "../../utils/eventImages";

export default function EventCard({
  id,
  name,
  startDate,
  venueName,
  minPrice,
  posterUrl,
}) {
  const image = posterUrl && posterUrl.trim() !== ""
    ? posterUrl
    : getEventImage({ name });

  return (
    <Link
      to={`/event/${id}`}
      className={styles.link}
    >
      <div className={styles.card}>

        <img
          src={image}
          alt={name}
          className={styles.image}
        />

        <div className={styles.content}>

          <h3>{name}</h3>

          <p>
            {new Date(startDate).toLocaleDateString(
              "en-GB",
              {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }
            )}
          </p>

          <span>{venueName}</span>

          <div className={styles.footer}>

            <strong>
              From {minPrice} AZN
            </strong>

            <button>
              Buy Ticket
            </button>

          </div>

        </div>

      </div>
    </Link>
  );
}