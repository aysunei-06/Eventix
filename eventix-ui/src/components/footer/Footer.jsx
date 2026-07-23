import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">

        <div className={styles.top}>

          <div>
            <h2 className={styles.logo}>Eventix</h2>

            <p>
              Discover concerts, theatre, sports,
              festivals and unforgettable live experiences.
            </p>
          </div>

          <div>
            <h3>Explore</h3>

            <ul>
              <li>Events</li>
              <li>Concerts</li>
              <li>Theatre</li>
              <li>Sports</li>
            </ul>
          </div>

          <div>
            <h3>Support</h3>

            <ul>
              <li>Help Center</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3>Follow Us</h3>

            <ul>
              <li>Instagram</li>
              <li>Facebook</li>
              <li>LinkedIn</li>
              <li>X (Twitter)</li>
            </ul>
          </div>

        </div>

        <div className={styles.bottom}>
          © 2026 Eventix. All rights reserved.
        </div>

      </div>
    </footer>
  );
}