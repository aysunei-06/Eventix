import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import authService from "../../services/authService";
import styles from "./Register.module.css";

export default function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    } else if (formData.firstName.length > 50) {
      newErrors.firstName =
        "Maximum 50 characters allowed.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    } else if (formData.lastName.length > 50) {
      newErrors.lastName =
        "Maximum 50 characters allowed.";
    }

    if (!formData.userName.trim()) {
      newErrors.userName = "Username is required.";
    } else if (formData.userName.length < 3) {
      newErrors.userName =
        "Username must be at least 3 characters.";
    } else if (formData.userName.length > 30) {
      newErrors.userName =
        "Maximum 30 characters allowed.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Invalid email address.";
    }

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

    setSuccess("");

    if (!validate()) return;

    try {
      setLoading(true);

      const result =
        await authService.register(formData);

      setSuccess(
        result.message ||
          "Registration completed successfully."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setErrors({
        api:
          error.response?.data?.message ||
          "Registration failed.",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
  <>
    <Navbar />

    <section className={styles.register}>
      <div className={styles.card}>
        <h1>Create Account 🚀</h1>

        <p>Join Eventix today.</p>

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
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            className={
              errors.firstName
                ? styles.errorInput
                : ""
            }
          />

          {errors.firstName && (
            <span className={styles.errorText}>
              {errors.firstName}
            </span>
          )}

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className={
              errors.lastName
                ? styles.errorInput
                : ""
            }
          />

          {errors.lastName && (
            <span className={styles.errorText}>
              {errors.lastName}
            </span>
          )}

          <input
            type="text"
            name="userName"
            placeholder="Username"
            value={formData.userName}
            onChange={handleChange}
            className={
              errors.userName
                ? styles.errorInput
                : ""
            }
          />

          {errors.userName && (
            <span className={styles.errorText}>
              {errors.userName}
            </span>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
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
              ? "Creating..."
              : "Register"}
          </button>
        </form>

        <div className={styles.links}>
          <p>
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>

    <Footer />
  </>
);
}