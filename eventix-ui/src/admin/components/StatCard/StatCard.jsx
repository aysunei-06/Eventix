import styles from "./StatCard.module.css";

export default function StatCard({
  title,
  value,
  icon,
  color,
  change = "+12%",
}) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>{title}</span>

        <span className={styles.badge}>
          ● {change}
        </span>
      </div>

      <h2>{value}</h2>

      <div className={styles.bottom}>
        <div className={styles.spark}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div
          className={styles.icon}
          style={{ color }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}