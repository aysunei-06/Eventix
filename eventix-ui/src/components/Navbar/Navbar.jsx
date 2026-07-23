import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <Link to="/" className={styles.logo}>
          Eventix
        </Link>

        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/">Events</Link>
          <Link to="/">About</Link>
          <Link to="/">Contact</Link>
        </nav>

        <div className={styles.actions}>
          <Link to="/login" className={styles.login}>
            Login
          </Link>

          <Link to="/register" className={styles.register}>
            Register
          </Link>
        </div>

      </div>
    </header>
  );
}