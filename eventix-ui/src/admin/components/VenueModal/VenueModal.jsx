import { useEffect, useState } from "react";
import { X } from "lucide-react";

import styles from "./VenueModal.module.css";
import venueService from "../../../services/venueService";

export default function VenueModal({ open, onClose, isEdit, venue }) {
  const emptyForm = {
    name: "",
    address: "",
    city: "",
    capacity: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (isEdit && venue) {
      setFormData({
        name: venue.name || "",
        address: venue.address || "",
        city: venue.city || "",
        capacity: venue.capacity || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [open, isEdit, venue]);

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
      const payload = {
        ...formData,
        capacity: Number(formData.capacity),
      };

      if (isEdit) {
        await venueService.update(venue.id, {
          id: venue.id,
          ...payload,
        });
      } else {
        await venueService.create(payload);
      }

      onClose();
    } catch (error) {
      console.error("Failed to save venue:", error);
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
            <h2>{isEdit ? "Edit Venue" : "Create Venue"}</h2>
            <p className={styles.subtitle}>
              {isEdit ? "Update venue information" : "Add a new venue location"}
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
            {/* Venue Name */}
            <div className={`${styles.group} ${styles.fullWidth}`}>
              <label htmlFor="venueName">Venue Name</label>
              <input
                id="venueName"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Grand National Arena"
                required
              />
            </div>

            {/* Address */}
            <div className={`${styles.group} ${styles.fullWidth}`}>
              <label htmlFor="venueAddress">Address</label>
              <input
                id="venueAddress"
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. 123 Main Street"
                required
              />
            </div>

            {/* City */}
            <div className={styles.group}>
              <label htmlFor="venueCity">City</label>
              <input
                id="venueCity"
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g. New York"
                required
              />
            </div>

            {/* Capacity */}
            <div className={styles.group}>
              <label htmlFor="venueCapacity">Capacity</label>
              <input
                id="venueCapacity"
                type="number"
                name="capacity"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                placeholder="5000"
                required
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
                ? "Update Venue"
                : "Save Venue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}