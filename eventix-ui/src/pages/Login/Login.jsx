import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { useAuth } from "../../context/AuthContext";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    emailOrUserName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      api: "",
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.emailOrUserName.trim()) {
      newErrors.emailOrUserName =
        "Email or Username is required.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");

    if (!validate()) return;

    try {
      setLoading(true);

      await login(formData);

      setSuccess("Login successful.");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setErrors({
        api:
          error.response?.data?.message ||
          "Email/Username or Password is incorrect.",
      });
    } finally {
      setLoading(false);
    }
  };return (
  <>
    <Navbar />

    <section className={styles.login}>
      <div className={styles.card}>
        <h1>Welcome Back 👋</h1>

        <p>Login to your Eventix account</p>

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
            type="text"
            name="emailOrUserName"
            placeholder="Email or Username"
            value={formData.emailOrUserName}
            onChange={handleChange}
            className={
              errors.emailOrUserName
                ? styles.errorInput
                : ""
            }
          />

          {errors.emailOrUserName && (
            <span className={styles.errorText}>
              {errors.emailOrUserName}
            </span>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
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

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>

        <div className={styles.links}>
          <p>
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </p>

          <p>
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </p>
        </div>
      </div>
    </section>

    <Footer />
  </>
);
}