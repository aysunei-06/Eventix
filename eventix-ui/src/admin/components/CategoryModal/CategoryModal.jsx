import { useEffect, useState } from "react";
import { X } from "lucide-react";

import styles from "./CategoryModal.module.css";
import categoryService from "../../../services/categoryService";

export default function CategoryModal({ open, onClose, isEdit, category }) {
  const emptyForm = {
    name: "",
    description: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (isEdit && category) {
      setFormData({
        name: category.name || "",
        description: category.description || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [open, isEdit, category]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await categoryService.update(category.id, {
          id: category.id,
          ...formData,
        });
      } else {
        await categoryService.create(formData);
      }

      onClose();
    } catch (error) {
      console.error("Failed to save category:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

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
          <div>
            <h2>{isEdit ? "Edit Category" : "Create Category"}</h2>
            <p className={styles.subtitle}>
              {isEdit ? "Update category information" : "Add a new category for events"}
            </p>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className={styles.body}>
            <div className={styles.group}>
              <label htmlFor="categoryName">Category Name</label>
              <input
                id="categoryName"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Concerts, Conferences"
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="categoryDescription">Description</label>
              <textarea
                id="categoryDescription"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                placeholder="Brief category description..."
              />
            </div>
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button type="submit" className={styles.saveBtn} disabled={loading}>
              {loading
                ? "Saving..."
                : isEdit
                ? "Update Category"
                : "Save Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}