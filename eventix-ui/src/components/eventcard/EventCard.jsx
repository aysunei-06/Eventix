import styles from "./EventCard.module.css";

export default function EventCard({
  image,
  title,
  date,
  venue,
  price,
}) {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} />

      <div className={styles.content}>
        <h3>{title}</h3>

        <p>{date}</p>

        <span>{venue}</span>

        <div className={styles.footer}>
          <strong>From {price} AZN</strong>

          <button>Buy</button>
        </div>
      </div>
    </div>
  );
}