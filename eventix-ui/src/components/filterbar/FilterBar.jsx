import { useState } from 'react';
import styles from './FilterBar.module.css';

const DATE_OPTIONS = ['Any date', 'Today', 'This weekend', 'This month'];
const PRICE_OPTIONS = ['Any price', 'Under 20 AZN', '20–50 AZN', '50+ AZN'];
const VENUE_OPTIONS = ['Any venue', 'Baku Crystal Hall', 'Heydar Aliyev Palace', 'Baku Boulevard Stage'];

function Dropdown({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.dropdown}>
      <button
        className={`${styles.trigger} ${value !== options[0] ? styles.triggerActive : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={styles.triggerLabel}>{label}</span>
        <span>{value}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className={styles.menu} role="listbox">
          {options.map((opt) => (
            <li key={opt}>
              <button
                role="option"
                aria-selected={value === opt}
                onClick={() => { onChange(opt); setOpen(false); }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function FilterBar() {
  const [date, setDate] = useState(DATE_OPTIONS[0]);
  const [price, setPrice] = useState(PRICE_OPTIONS[0]);
  const [venue, setVenue] = useState(VENUE_OPTIONS[0]);

  return (
    <div className={`${styles.bar} container`}>
      <Dropdown label="Date" options={DATE_OPTIONS} value={date} onChange={setDate} />
      <Dropdown label="Venue" options={VENUE_OPTIONS} value={venue} onChange={setVenue} />
      <Dropdown label="Price" options={PRICE_OPTIONS} value={price} onChange={setPrice} />
      <button className={styles.clearBtn} onClick={() => { setDate(DATE_OPTIONS[0]); setPrice(PRICE_OPTIONS[0]); setVenue(VENUE_OPTIONS[0]); }}>
        Clear filters
      </button>
    </div>
  );
}
