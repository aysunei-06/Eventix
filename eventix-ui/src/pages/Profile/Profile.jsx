import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import profileService from "../../services/profileService";
import styles from "./Profile.module.css";

export default function Profile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    oldPassword: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const result = await profileService.getProfile();

      const user = result.data;

      setFormData({
        firstName: user.firstName ?? "",
        lastName: user.lastName ?? "",
        userName: user.userName ?? "",
        email: user.email ?? "",
        oldPassword: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        navigate("/login");
        return;
      }

      alert(
        error.response?.data?.message ||
        "Failed to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await profileService.updateProfile(formData);

      alert(result.message);

      setFormData((prev) => ({
        ...prev,
        oldPassword: "",
        password: "",
        confirmPassword: "",
      }));
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        navigate("/login");
        return;
      }

      alert(
        error.response?.data?.message ||
        "Update failed."
      );
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className={styles.loading}>Loading...</div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className={styles.profile}>
        <div className={styles.card}>
          <h1>My Profile</h1>

          <form className={styles.form} onSubmit={handleSubmit}>
            <h2>Personal Information</h2>

            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />

            <input
              type="text"
              name="userName"
              placeholder="Username"
              value={formData.userName}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <hr />

            <h2>Change Password</h2>

            <input
              type="password"
              name="oldPassword"
              placeholder="Current Password"
              value={formData.oldPassword}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="New Password"
              value={formData.password}
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            <button type="submit">
              Save Changes
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}