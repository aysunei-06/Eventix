import styles from "./CategorySection.module.css";

import concert from "../../assets/images/concert1.jpg";
import theatre from "../../assets/images/theatre.jpg";
import sport from "../../assets/images/sport.jpg";
import comedy from "../../assets/images/comedy.jpg";
import festival from "../../assets/images/festival.jpg";

const categories = [
  {
    id: 1,
    title: "Concerts",
    image: concert,
  },
  {
    id: 2,
    title: "Theatre",
    image: theatre,
  },
  {
    id: 3,
    title: "Sports",
    image: sport,
  },
  {
    id: 4,
    title: "Comedy",
    image: comedy,
  },
  {
    id: 5,
    title: "Festivals",
    image: festival,
  },
];

export default function CategorySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>Browse Categories</h2>

        <div className={styles.grid}>
          {categories.map((item) => (
            <div
              key={item.id}
              className={styles.card}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className={styles.overlay}></div>

              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}