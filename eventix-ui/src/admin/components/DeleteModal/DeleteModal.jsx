import styles from "./DeleteModal.module.css";
import { TriangleAlert, X } from "lucide-react";

export default function DeleteModal({
  open,
  onClose,
  onConfirm,
  title = "Delete Item?",
  description = "This action cannot be undone. Are you sure you want to proceed?",
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Top Close Button */}
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={16} />
        </button>

        {/* Warning Badge Icon */}
        <div className={styles.iconWrapper}>
          <TriangleAlert size={28} />
        </div>

        {/* Modal Text Content */}
        <h2>{title}</h2>
        <p>{description}</p>

        {/* Action Buttons */}
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="button"
            className={styles.deleteBtn}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}