import { useEffect, useState } from "react";
import styles from "./CategoryModal.module.css";

export default function CategoryModal({
  open,
  onClose,
  onSave,
  category,
}) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name);
    } else {
      setName("");
    }
  }, [category]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      id: category?.id,
      name,
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>
          {category ? "Edit Category" : "Add Category"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label>Category Name</label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Concert"
          />

          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.cancel}
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.save}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}