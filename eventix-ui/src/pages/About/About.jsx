import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./About.module.css";

export default function About() {
  return (
    <>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">

          <h1>About Eventix</h1>

          <p>
            Eventix is your modern event ticketing platform where you can
            discover concerts, theatre performances, sports matches,
            festivals and unforgettable experiences across Azerbaijan.
          </p>

        </div>
      </section>

      <section className={styles.about}>
        <div className="container">

          <div className={styles.grid}>

            <div>
              <h2>Who We Are</h2>

              <p>
                Eventix is designed to make discovering and booking events
                easier than ever. Our mission is to connect people with the
                best entertainment experiences.
              </p>
            </div>

            <div>
              <h2>Our Mission</h2>

              <p>
                We aim to provide a fast, secure and user-friendly ticket
                booking experience for everyone.
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className={styles.stats}>
        <div className="container">

          <div className={styles.cards}>

            <div>
              <h2>500+</h2>
              <span>Events</span>
            </div>

            <div>
              <h2>50K+</h2>
              <span>Tickets Sold</span>
            </div>

            <div>
              <h2>100+</h2>
              <span>Venues</span>
            </div>

            <div>
              <h2>25K+</h2>
              <span>Happy Customers</span>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}