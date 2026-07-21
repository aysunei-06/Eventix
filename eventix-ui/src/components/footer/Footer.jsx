import styles from './Footer.module.css';
import { CATEGORIES } from '../../data/events';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.top} container`}>
        <div className={styles.brandCol}>
          <a href="/" className={styles.logo}>
            <span className={styles.logoMark}>●</span>
            Stage<span className={styles.logoAccent}>hold</span>
          </a>
          <p className={styles.tagline}>
            Every seat, every stage, one ticket away.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Categories</h4>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}><a href={`/category/${c.id}`}>{c.label}</a></li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Company</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/organizers">For organizers</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Support</h4>
          <ul>
            <li><a href="/help">Help center</a></li>
            <li><a href="/refunds">Refunds</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/privacy">Privacy</a></li>
          </ul>
        </div>
      </div>

      <div className={`${styles.bottom} container`}>
        <span>© {new Date().getFullYear()} Stagehold. All rights reserved.</span>
        <span className={styles.mono}>MADE FOR LIVE EVENTS</span>
      </div>
    </footer>
  );
}
