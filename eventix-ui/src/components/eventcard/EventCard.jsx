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
  const image =
    posterUrl && posterUrl.trim() !== ""
      ? posterUrl.startsWith("http")
        ? posterUrl
        : `https://localhost:7192${posterUrl}`
      : getEventImage({ name });
  const formattedDate = startDate
    ? new Date(startDate).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    : "Coming Soon";

  return (
    <Link to={`/event/${id}`} className={styles.cardLink}>
      <div className={styles.card}>
        {/* Image Container with Overlay Badge */}
        <div className={styles.imageWrapper}>
          <img src={image} alt={name || "Event"} className={styles.image} />
          <div className={styles.imageOverlay} />
          {minPrice !== undefined && minPrice !== null && (
            <span className={styles.priceTag}>
              From {minPrice} AZN
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className={styles.content}>
          <h3 className={styles.title} title={name}>
            {name || "Untitled Event"}
          </h3>

          <div className={styles.details}>
            <p className={styles.date}>
              <span className={styles.icon}>📅</span> {formattedDate}
            </p>

            {venueName && (
              <p className={styles.location}>
                <span className={styles.icon}>📍</span> {venueName}
              </p>
            )}
          </div>

          {/* Styled Action Element */}
          <div className={styles.actionBtn}>
            Buy Ticket
          </div>
        </div>
      </div>
    </Link>
  );
}