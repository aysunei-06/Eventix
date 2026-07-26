import { useEffect, useState } from "react";
import {
  Link,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import authService from "../../services/authService";
import styles from "./ResetPassword.module.css";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    token: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      email: searchParams.get("email") || "",
      token: searchParams.get("token") || "",
    }));
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setErrors({});
    setSuccess("");
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Confirm password is required.";
    } else if (
      formData.password !==
      formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const result =
        await authService.resetPassword(formData);

      setSuccess(result.message);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setErrors({
        api:
          error.response?.data?.message ||
          "Password reset failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className={styles.reset}>
        <div className={styles.card}>
          <h1>Reset Password</h1>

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
              type="password"
              name="password"
              placeholder="New Password"
              value={formData.password}
              onChange={handleChange}
              className={
                errors.password
                  ? styles.errorInput
                  : ""
              }
            />

            {errors.password && (
              <span className={styles.errorText}>
                {errors.password}
              </span>
            )}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={
                errors.confirmPassword
                  ? styles.errorInput
                  : ""
              }
            />

            {errors.confirmPassword && (
              <span className={styles.errorText}>
                {errors.confirmPassword}
              </span>
            )}

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Resetting..."
                : "Reset Password"}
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