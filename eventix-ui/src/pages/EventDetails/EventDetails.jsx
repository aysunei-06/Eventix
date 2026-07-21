import { useState } from 'react';
import { EVENTS } from '../../data/events';
import { getEventExtra, TICKET_CATEGORIES } from '../../data/eventDetails';
import { generateSeatMap } from '../../data/seatmap';
import SeatMap from '../../components/seatmap/SeatMap';
import styles from './EventDetails.module.css';

export default function EventDetails({ eventId }) {
  const event = EVENTS.find((e) => e.id === eventId) ?? EVENTS[0];
  const extra = getEventExtra(event.id);
  const sections = generateSeatMap(event.id, extra.categoryPrices);
  const [showSeatMap, setShowSeatMap] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const dateLabel = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleContinue = (selectedSeats, total) => {
    setConfirmed({ selectedSeats, total });
    // In production: POST /api/orders/hold { eventId, seatIds } and
    // start the 10-minute reservation timer, then route to /cart.
  };

  return (
    <div className={styles.page}>
      <div className={styles.heroBand}>
        <img src={event.image} alt="" className={styles.heroImage} />
        <div className={styles.heroScrim} />
        <div className={`${styles.heroContent} container`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href={`/category/${event.category}`}>{event.category}</a>
            <span>/</span>
            <span aria-current="page">{event.title}</span>
          </nav>
          <h1 className={styles.title}>{event.title}</h1>
          <p className={styles.artist}>{event.artist}</p>
        </div>
      </div>

      <div className={`${styles.body} container`}>
        <div className={styles.main}>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Date</span>
              <span className={styles.infoValue}>{dateLabel}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Doors open</span>
              <span className={styles.infoValue}>{extra.doorsOpen} &middot; show at {event.time}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Venue</span>
              <span className={styles.infoValue}>{event.venue}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Age limit</span>
              <span className={styles.infoValue}>{extra.ageLimit}</span>
            </div>
          </div>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About this event</h2>
            <p className={styles.description}>{extra.description}</p>
          </section>

          {extra.gallery.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Gallery</h2>
              <div className={styles.gallery}>
                {extra.gallery.map((src) => (
                  <img key={src} src={src} alt="" loading="lazy" />
                ))}
              </div>
            </section>
          )}

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Venue</h2>
            <div className={styles.venueCard}>
              <div className={styles.venuePin}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <p className={styles.venueName}>{event.venue}</p>
                <p className={styles.venueAddress}>{extra.address}</p>
              </div>
            </div>
          </section>

          <section id="seats" className={styles.section}>
            <h2 className={styles.sectionTitle}>Choose your seats</h2>
            {!showSeatMap ? (
              <button type="button" className={styles.openSeatMapBtn} onClick={() => setShowSeatMap(true)}>
                Buy ticket
              </button>
            ) : (
              <SeatMap categories={TICKET_CATEGORIES} sections={sections} currency={event.currency} onContinue={handleContinue} />
            )}

            {confirmed && (
              <p className={styles.confirmedNote}>
                {confirmed.selectedSeats.length} seat{confirmed.selectedSeats.length > 1 ? 's' : ''} held for 10 minutes &middot; total {confirmed.total} {event.currency}. Proceed to checkout to complete your purchase.
              </p>
            )}
          </section>
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.priceCard}>
            <span className={styles.priceLabel}>Tickets from</span>
            <span className={styles.priceValue}>{event.priceFrom} {event.currency}</span>
            <a href="#seats" className={styles.priceCta}>Buy ticket</a>
            <ul className={styles.categoryList}>
              {Object.values(TICKET_CATEGORIES).map((cat) => (
                <li key={cat.id} className={styles.categoryRow}>
                  <span className={`${styles.categoryDot} ${styles[`dot_${cat.color}`]}`} />
                  {cat.label}
                  <span className={styles.categoryPrice}>
                    {extra.categoryPrices?.[cat.id] ?? '—'} {event.currency}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
