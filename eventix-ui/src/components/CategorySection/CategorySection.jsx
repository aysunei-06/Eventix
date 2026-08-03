import { Link } from "react-router-dom";
import styles from "./CategorySection.module.css";

import concert from "../../assets/images/concert1.jpg";
import theatre from "../../assets/images/theatre.jpg";
import sport from "../../assets/images/sport.jpg";
import comedy from "../../assets/images/comedy.jpg";
import festival from "../../assets/images/festival.jpg";

const categories = [
  { id: "concerts", title: "Concerts", image: concert, icon: "🎵" },
  { id: "theatre", title: "Theatre", image: theatre, icon: "🎭" },
  { id: "sports", title: "Sports", image: sport, icon: "⚽" },
  { id: "comedy", title: "Comedy", image: comedy, icon: "😂" },
  { id: "festivals", title: "Festivals", image: festival, icon: "🎉" },
];

export default function CategorySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        {/* Header */}
        <header className={styles.header}>
          <span className={styles.badge}>Categories</span>
          <h2 className={styles.title}>Browse Categories</h2>
          <p className={styles.subtitle}>
            Find events that match your interests.
          </p>
        </header>

        {/* Categories Grid */}
        <div className={styles.grid}>
          {categories.map((item) => (
            <Link
              key={item.id}
              to={`/events?category=${item.id}`}
              className={styles.card}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className={styles.overlay} />

              {/* Floating Icon Badge */}
              <div className={styles.iconBadge}>{item.icon}</div>

              {/* Bottom Content */}
              <div className={styles.content}>
                <h3>{item.title}</h3>
                <span className={styles.arrow}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}