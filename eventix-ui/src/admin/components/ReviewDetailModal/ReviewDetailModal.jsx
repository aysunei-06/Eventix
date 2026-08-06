import { MessageSquare } from "lucide-react";
import { X, Star, User, Calendar } from "lucide-react";
import styles from "./ReviewDetailModal.module.css";

export default function ReviewDetailModal({ open, onClose, review }) {
  if (!open || !review) return null;

  // Generate 5 stars dynamically
  const renderStars = (rating = 0) => {
    return Array.from({ length: 5 }, (_, index) => {
      const isFilled = index < Math.floor(rating);
      return (
        <Star
          key={index}
          size={16}
          className={isFilled ? styles.starFilled : styles.starEmpty}
        />
      );
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className={styles.header}>

          <div className={styles.headerLeft}>

            <div className={styles.avatar}>
              <User size={24} />
            </div>

            <div>

              <h2>Review Details</h2>

              <p className={styles.subtitle}>
                Feedback submitted by user
              </p>

            </div>

          </div>

          <button
            className={styles.closeBtn}
            onClick={onClose}
          >
            <X size={18} />
          </button>

        </div>

        {/* Content Body */}
        <div className={styles.body}>
          <div className={styles.infoGrid}>
            {/* User */}
            <div className={styles.card}>
              <span className={styles.label}>
                <User size={13} /> User
              </span>
              <strong className={styles.value}>
                {review.userName || "Anonymous"}
              </strong>
            </div>

            {/* Rating */}
            <div className={styles.card}>
              <span className={styles.label}>Rating</span>
              <div className={styles.ratingRow}>
                <div className={styles.stars}>{renderStars(review.rating)}</div>
                <strong className={styles.ratingBadge}>
                  {review.rating}/5
                </strong>
              </div>
            </div>

            {/* Created At */}
            <div className={`${styles.card} ${styles.fullWidth}`}>
              <span className={styles.label}>
                <Calendar size={13} /> Created At
              </span>
              <div className={styles.dateBadge}>
                <Calendar size={18} />

                {review.createdAt
                  ? new Date(review.createdAt).toLocaleString()
                  : "N/A"}

              </div>
            </div>

            {/* Comment */}
            <div className={`${styles.card} ${styles.fullWidth}`}>
              <span className={styles.label}>
                <MessageSquare size={14} />
                Comment
              </span>
              <div className={styles.commentBox}>
                <p>{review.comment || "No comment provided."}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button type="button" className={styles.closeModalBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}