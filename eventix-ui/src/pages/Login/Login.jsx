import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { useAuth } from "../../context/AuthContext";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    emailOrUserName: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await login(formData);

      alert("Login successful!");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ??
          "Email/Username or password is incorrect."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className={styles.login}>
        <div className={styles.card}>
          <h1>Welcome Back 👋</h1>

          <p>Login to your Eventix account</p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="emailOrUserName"
              placeholder="Email or Username"
              value={formData.emailOrUserName}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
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