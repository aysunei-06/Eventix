import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Register.module.css";

export default function Register() {
  return (
    <>
      <Navbar />

      <section className={styles.register}>
        <div className={styles.card}>
          <h1>Create Account 🚀</h1>

          <p>Create your Eventix account</p>

          <form>
            <input
              type="text"
              placeholder="First Name"
            />

            <input
              type="text"
              placeholder="Last Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <button type="submit">
              Register
            </button>
          </form>

          <span>
            Already have an account? Login
          </span>
        </div>
      </section>

      <Footer />
    </>
  );
}