import styles from "./StatCard.module.css";

export default function StatCard({ title, value, icon, color }) {
  return (
    <div className={styles.card}>
      <div
        className={styles.icon}
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <div>
        <h4>{title}</h4>
        <h2>{value}</h2>
      </div>
    </div>
  );
}