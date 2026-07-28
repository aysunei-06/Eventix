import styles from "./DeleteModal.module.css";
import { TriangleAlert } from "lucide-react";

export default function DeleteModal({
  open,
  onClose,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        <div className={styles.icon}>
          <TriangleAlert size={48} />
        </div>

        <h2>Delete Category?</h2>

        <p>
          This action cannot be undone.
        </p>

        <div className={styles.buttons}>
          <button
            className={styles.cancel}
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className={styles.delete}
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}