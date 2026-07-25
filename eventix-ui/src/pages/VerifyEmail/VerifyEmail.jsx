import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import authService from "../../services/authService";
import styles from "./VerifyEmail.module.css";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email");
  const token = searchParams.get("token");

  const [message, setMessage] = useState("Verifying your email...");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        const result = await authService.verifyEmail(email, token);

        setSuccess(true);
        setMessage(result.message || "Email verified successfully.");
      } catch (error) {
        setSuccess(false);
        setMessage(
          error.response?.data?.message ||
            "Email verification failed."
        );
      }
    };

    verify();
  }, []);

  return (
    <>
      <Navbar />

      <section className={styles.verify}>
        <div className={styles.card}>
          <h1>{success ? "✅ Success" : "❌ Verification"}</h1>

          <p>{message}</p>

          {success && (
            <Link to="/login" className={styles.button}>
              Go to Login
            </Link>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}