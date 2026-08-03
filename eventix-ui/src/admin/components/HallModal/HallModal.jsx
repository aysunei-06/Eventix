import { useEffect, useState } from "react";
import { X, ChevronDown } from "lucide-react";

import hallService from "../../../services/hallService";
import venueService from "../../../services/venueService";

import styles from "./HallModal.module.css";

export default function HallModal({ open, onClose, isEdit, hall }) {
  const emptyForm = {
    name: "",
    capacity: "",
    venueId: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    loadVenues();

    if (isEdit && hall) {
      setFormData({
        name: hall.name || "",
        capacity: hall.capacity || "",
        venueId: hall.venueId || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [open, hall, isEdit]);

  const loadVenues = async () => {
    try {
      const data = await venueService.getAll();
      setVenues(data);
    } catch (err) {
      console.error(err);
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
    setLoading(true);

    try {
      const data = {
        ...formData,
        capacity: Number(formData.capacity),
      };

      if (isEdit) {
        await hallService.update(hall.id, {
          id: hall.id,
          ...data,
        });
      } else {
        await hallService.create(data);
      }

      onClose();
    } catch (err) {
      console.error(err);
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
            <h2>{isEdit ? "Edit Hall" : "Create Hall"}</h2>
            <p>{isEdit ? "Update hall details below." : "Add a new hall to the venue."}</p>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className={styles.body}>
            <div className={styles.group}>
              <label htmlFor="hallName">Hall Name</label>
              <input
                id="hallName"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Main Hall"
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="capacity">Capacity</label>
              <input
                id="capacity"
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                placeholder="e.g. 1000"
                required
              />
            </div>

            <div className={styles.group}>
              <label htmlFor="venueSelect">Venue</label>
              <div className={styles.selectWrapper}>
                <select
                  id="venueSelect"
                  name="venueId"
                  value={formData.venueId}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled hidden>
                    Select Venue...
                  </option>

                  {venues.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className={styles.selectArrow} />
              </div>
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

            <button
              type="submit"
              className={styles.saveBtn}
              disabled={loading}
            >
              {loading ? "Saving..." : isEdit ? "Update Hall" : "Save Hall"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}