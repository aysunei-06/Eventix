import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import authService from "../../services/authService";
import styles from "./ForgotPassword.module.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);

    setErrors({});
    setSuccess("");
  };

  const validate = () => {
    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Invalid email address.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const result = await authService.forgotPassword(email);

      setSuccess(
        result.message ||
          "Reset link sent successfully."
      );

      setEmail("");
    } catch (error) {
      setErrors({
        api:
          error.response?.data?.message ||
          "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className={styles.forgot}>
        <div className={styles.card}>
          <h1>Forgot Password</h1>

          <p>
            Enter your email address and we'll send
            you a password reset link.
          </p>

          {success && (
            <p className={styles.successText}>
              {success}
            </p>
          )}

          {errors.api && (
            <p className={styles.errorText}>
              {errors.api}
            </p>
          )}

          <form
            className={styles.form}
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={handleChange}
              className={
                errors.email
                  ? styles.errorInput
                  : ""
              }
            />

            {errors.email && (
              <span className={styles.errorText}>
                {errors.email}
              </span>
            )}

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Sending..."
                : "Send Reset Link"}
            </button>
          </form>

          <div className={styles.links}>
            <Link to="/login">
              Back to Login
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}