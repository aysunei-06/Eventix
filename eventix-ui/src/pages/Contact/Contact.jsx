import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">
          <h1>Contact Us</h1>

          <p>
            We'd love to hear from you. Send us your questions, feedback or
            partnership requests.
          </p>
        </div>
      </section>

      <section className={styles.contact}>
        <div className="container">

          <div className={styles.wrapper}>

            <div className={styles.info}>

              <h2>Get in Touch</h2>

              <div className={styles.item}>
                <h3>📍 Address</h3>
                <p>Baku, Azerbaijan</p>
              </div>

              <div className={styles.item}>
                <h3>📧 Email</h3>
                <p>info@eventix.az</p>
              </div>

              <div className={styles.item}>
                <h3>📞 Phone</h3>
                <p>+994 50 123 45 67</p>
              </div>

            </div>

            <form className={styles.form}>

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
              ></textarea>

              <button>
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}