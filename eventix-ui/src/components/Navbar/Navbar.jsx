import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Eventix
        </Link>

        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className={styles.actions}>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className={styles.login}>
                Profile
              </Link>

              <button
                onClick={logout}
                className={styles.logout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.login}>
                Login
              </Link>

              <Link to="/register" className={styles.register}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}