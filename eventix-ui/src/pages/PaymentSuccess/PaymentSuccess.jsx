import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import reviewService from "../../services/reviewService";
import paymentService from "../../services/paymentService";
import styles from "./PaymentSuccess.module.css";

export default function PaymentSuccess() {

  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const confirm = async () => {
      const sessionId = new URLSearchParams(window.location.search).get("session_id");

      if (!sessionId) return;

      await paymentService.confirm(sessionId);
    };

    confirm();
  }, []);
  const handleSubmitReview = async () => {
    try {
      await reviewService.create({
        rating,
        comment,
      });

      alert("Thank you for your feedback! ❤️");

      setRating(5);
      setComment("");

    } catch (err) {
      console.log(err);
      alert("Failed to submit review.");
    }
  };
  return (
    <div className={styles.page}>
      <div className={styles.card}>

        <div className={styles.icon}>
          ✓
        </div>

        <h1 className={styles.title}>
          Payment Successful
        </h1>

        <p className={styles.text}>
          Your payment has been completed successfully.
          Your tickets are now ready.
        </p>

        <div className={styles.info}>

          <div className={styles.infoRow}>
            <span className={styles.label}>Status</span>
            <span className={styles.value}>Paid</span>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.label}>Tickets</span>
            <span className={styles.value}>Issued</span>
          </div>

        </div>

        <button
          className={styles.button}
          onClick={() => navigate("/my-tickets")}
        >
          Go to My Tickets
        </button>
        <div className={styles.reviewSection}>
          <h2>Share your experience</h2>

          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={5}>⭐⭐⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={1}>⭐</option>
          </select>

          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            className={styles.reviewButton}
            onClick={handleSubmitReview}
          >
            Submit Review
          </button>
        </div>

      </div>
    </div>
  );

}