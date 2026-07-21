import { useMemo, useState } from 'react';
import styles from './SeatMap.module.css';

const CATEGORY_CLASS = {
  vip: styles.seatVip,
  premium: styles.seatPremium,
  standard: styles.seatStandard,
};

function SeatButton({ seat, categoryId, price, selected, onToggle }) {
  const isSold = seat.status === 'sold';
  const classNames = [
    styles.seat,
    !isSold && CATEGORY_CLASS[categoryId],
    selected && styles.seatSelected,
    isSold && styles.seatSold,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classNames}
      disabled={isSold}
      aria-pressed={selected}
      aria-label={`Seat ${seat.row}${seat.number}, ${isSold ? 'sold' : `${price} AZN`}${selected ? ', selected' : ''}`}
      onClick={() => onToggle(seat)}
    >
      {seat.number}
    </button>
  );
}

export default function SeatMap({ categories, sections, currency = 'AZN', onContinue }) {
  const [selected, setSelected] = useState([]); // [{ id, row, number, categoryId, label, price }]

  const toggleSeat = (seat, section) => {
    setSelected((prev) => {
      const exists = prev.find((s) => s.id === seat.id);
      if (exists) return prev.filter((s) => s.id !== seat.id);
      return [
        ...prev,
        {
          id: seat.id,
          row: seat.row,
          number: seat.number,
          categoryId: section.categoryId,
          label: categories[section.categoryId]?.label ?? section.categoryId,
          price: section.price,
        },
      ];
    });
  };

  const total = useMemo(() => selected.reduce((sum, s) => sum + s.price, 0), [selected]);
  const selectedIds = useMemo(() => new Set(selected.map((s) => s.id)), [selected]);

  return (
    <div className={styles.wrap}>
      <div className={styles.mapArea}>
        <div className={styles.stage}>Stage</div>

        {sections.map((section, sIndex) => (
          <div key={section.id}>
            <div className={styles.sectionHeader}>
              <span className={`${styles.sectionDot} ${CATEGORY_CLASS[section.categoryId]}`} />
              <span className={styles.sectionLabel}>{section.label}</span>
              <span className={styles.sectionPrice}>{section.price} {currency}</span>
            </div>

            <div className={styles.rows}>
              {section.rows.map((row) => (
                <div key={row.label} className={styles.row}>
                  <span className={styles.rowLabel}>{row.label}</span>
                  <div className={styles.seatsInRow}>
                    {row.seats.map((seat) => (
                      <SeatButton
                        key={seat.id}
                        seat={seat}
                        categoryId={section.categoryId}
                        price={section.price}
                        selected={selectedIds.has(seat.id)}
                        onToggle={(s) => toggleSeat(s, section)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Signature perforation divider, echoing the ticket-stub cards */}
            {sIndex < sections.length - 1 && (
              <div className={styles.perforation} aria-hidden="true">
                <span className={styles.notch} data-side="left" />
                <span className={styles.notch} data-side="right" />
              </div>
            )}
          </div>
        ))}

        <div className={styles.legend}>
          <span className={styles.legendItem}><i className={`${styles.legendSwatch} ${styles.seatVip}`} />VIP</span>
          <span className={styles.legendItem}><i className={`${styles.legendSwatch} ${styles.seatPremium}`} />Premium</span>
          <span className={styles.legendItem}><i className={`${styles.legendSwatch} ${styles.seatStandard}`} />Standard</span>
          <span className={styles.legendItem}><i className={`${styles.legendSwatch} ${styles.seatSelected}`} />Selected</span>
          <span className={styles.legendItem}><i className={`${styles.legendSwatch} ${styles.seatSold}`} />Sold</span>
        </div>
      </div>

      <aside className={styles.summary}>
        <h3 className={styles.summaryTitle}>Your seats</h3>

        {selected.length === 0 ? (
          <p className={styles.summaryEmpty}>Tap available seats on the map to add them here.</p>
        ) : (
          <ul className={styles.summaryList}>
            {selected.map((s) => (
              <li key={s.id} className={styles.summaryRow}>
                <span>
                  <span className={`${styles.summaryDot} ${CATEGORY_CLASS[s.categoryId]}`} />
                  Row {s.row}, Seat {s.number}
                </span>
                <span className={styles.summaryPrice}>{s.price} {currency}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.summaryTotalRow}>
          <span>Total</span>
          <span className={styles.summaryTotal}>{total} {currency}</span>
        </div>

        <button
          type="button"
          className={styles.continueBtn}
          disabled={selected.length === 0}
          onClick={() => onContinue?.(selected, total)}
        >
          {selected.length === 0 ? 'Select seats to continue' : `Add to cart · held for 10 min`}
        </button>
      </aside>
    </div>
  );
}
