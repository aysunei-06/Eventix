import { useEffect, useState, useCallback } from 'react';
import styles from './HeroBanner.module.css';
import React from 'react';

export default function HeroBanner({ slides }) {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((i) => (i + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[active];

  return (
    <section className={styles.hero}>
      <div className={styles.backdrop}>
        {slides.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt=""
            className={`${styles.bgImage} ${i === active ? styles.bgImageActive : ''}`}
          />
        ))}
        <div className={styles.scrim} />
      </div>

      <div className={`${styles.content} container`}>
        <span className={styles.eyebrow}>Featured event</span>
        <h1 className={styles.title}>{slide.title}</h1>
        <p className={styles.subtitle}>
          {slide.venue} &middot; {new Date(slide.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
        </p>
        <div className={styles.ctaRow}>
          <a href={`/event/${slide.id}`} className={styles.ctaPrimary}>
            Buy ticket &mdash; from {slide.priceFrom} {slide.currency}
          </a>
          <a href={`/event/${slide.id}`} className={styles.ctaGhost}>View details</a>
        </div>
      </div>

      <div className={styles.dots}>
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
