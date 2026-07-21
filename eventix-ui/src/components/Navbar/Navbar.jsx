import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { CATEGORIES } from '../../data/events';

const LANGUAGES = ['AZ', 'EN', 'RU'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState('AZ');
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={`${styles.topRow} container`}>
        <a href="/" className={styles.logo} aria-label="Stagehold home">
          <span className={styles.logoMark}>●</span>
          Event<span className={styles.logoAccent}>Ix</span>
        </a>

        <div className={styles.search}>
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search events, artists, venues..."
            aria-label="Search events, artists, venues"
          />
        </div>

        <div className={styles.actions}>
          <div className={styles.langWrap}>
            <button
              className={styles.langBtn}
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              {lang}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {langOpen && (
              <ul className={styles.langMenu} role="listbox">
                {LANGUAGES.map((l) => (
                  <li key={l}>
                    <button
                      role="option"
                      aria-selected={lang === l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button className={styles.ghostBtn}>Sign in</button>
          <button className={styles.primaryBtn}>Sign up</button>

          <button
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav className={`${styles.catNav} container`} aria-label="Event categories">
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <a href={`/category/${c.id}`}>{c.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <div className={styles.mobilePanel}>
          <div className={styles.search}>
            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input type="text" placeholder="Search events, artists, venues..." />
          </div>
          <ul className={styles.mobileCats}>
            {CATEGORIES.map((c) => (
              <li key={c.id}><a href={`/category/${c.id}`}>{c.label}</a></li>
            ))}
          </ul>
          <div className={styles.mobileAuth}>
            <button className={styles.ghostBtn}>Sign in</button>
            <button className={styles.primaryBtn}>Sign up</button>
          </div>
        </div>
      )}
    </header>
  );
}
