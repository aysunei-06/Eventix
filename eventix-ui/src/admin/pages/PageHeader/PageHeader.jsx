import styles from "./PageHeader.module.css";

export default function PageHeader({
  title,
  subtitle,
  buttonText,
  onClick,
}) {
  return (
    <div className={styles.header}>
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <button onClick={onClick} className={styles.button}>
        {buttonText}
      </button>
    </div>
  );
}