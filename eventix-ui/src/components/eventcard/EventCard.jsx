import styles from './EventCard.module.css';

const TAG_LABEL = {
  trending: 'Trending',
  bestseller: 'Best seller',
  'live-soon': 'Selling fast',
  upcoming: 'Upcoming',
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
  };
}

export default function EventCard({ event }) {
  const { day, month } = formatDate(event.date);
  const lowStock = event.seatsLeft <= 15;

  return (
    <a href={`/event/${event.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={event.image} alt="" loading="lazy" />
        <div className={styles.dateBadge}>
          <span className={styles.day}>{day}</span>
          <span className={styles.month}>{month}</span>
        </div>
        {event.tag && (
          <span className={`${styles.tag} ${lowStock ? styles.tagUrgent : ''}`}>
            {TAG_LABEL[event.tag] ?? event.tag}
          </span>
        )}
      </div>

      {/* Signature ticket-stub tear line: perforated edge with cut notches */}
      <div className={styles.perforation} aria-hidden="true">
        <span className={styles.notch} data-side="left" />
        <span className={styles.notch} data-side="right" />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{event.title}</h3>
        <p className={styles.artist}>{event.artist}</p>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            {event.venue}
          </span>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {event.time}
          </span>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>
            <span className={styles.priceLabel}>from</span>
            <span className={styles.priceValue}>{event.priceFrom} {event.currency}</span>
          </div>
          <span className={styles.buyBtn}>Buy ticket</span>
        </div>
      </div>
    </a>
  );
}
