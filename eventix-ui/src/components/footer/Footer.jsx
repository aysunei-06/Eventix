import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";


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
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/events?category=concert">Concerts</Link></li>
              <li><Link to="/events?category=theatre">Theatre</Link></li>
              <li><Link to="/events?category=sports">Sports</Link></li>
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
            Made with ❤️ using React & .NET
        </div>

      </div>
    </footer>
  );
}