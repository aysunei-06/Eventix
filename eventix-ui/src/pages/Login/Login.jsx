import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Login.module.css";

export default function Login() {
  return (
    <>
      <Navbar />

      <section className={styles.login}>
        <div className={styles.card}>
          <h1>Welcome Back 👋</h1>

          <p>Login to your Eventix account</p>

          <form>
            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button type="submit">
              Login
            </button>
          </form>

          <span>
            Don't have an account? Register
          </span>
        </div>
      </section>

      <Footer />
    </>
  );
}