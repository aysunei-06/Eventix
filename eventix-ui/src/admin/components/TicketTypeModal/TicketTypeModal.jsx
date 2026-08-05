import { useEffect, useState } from "react";
import { X } from "lucide-react";
import eventService from "../../../services/eventService";
import styles from "./TicketTypeModal.module.css";
import ticketTypeService from "../../../services/ticketTypeService";

export default function TicketTypeModal({ open, onClose, ticketType, isEdit }) {
  const emptyForm = {
    name: "",
    price: "",
    quantity: "",
    eventId: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!open) return;

    loadEvents();

    if (ticketType && isEdit) {
      setForm({
        name: ticketType.name || "",
        price: ticketType.price || "",
        quantity: ticketType.quantity || "",
        eventId: ticketType.eventId || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [open, ticketType, isEdit]);

  if (!open) return null;

  const loadEvents = async () => {
    try {
      const data = await eventService.getAll();
      setEvents(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        await ticketTypeService.update(ticketType.id, {
          id: ticketType.id,
          name: form.name,
          price: Number(form.price),
          quantity: Number(form.quantity),
        });
      } else {
        await ticketTypeService.create({
          name: form.name,
          price: Number(form.price),
          quantity: Number(form.quantity),
          eventId: form.eventId,
        });
      }

      onClose();
    } catch (err) {
      console.error("Failed to save ticket type:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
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
          <div>
            <h2>{isEdit ? "Edit Ticket Type" : "Create Ticket Type"}</h2>
            <p className={styles.subtitle}>
              {isEdit ? "Update pricing and stock details" : "Add a new ticket tier"}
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
            {/* Ticket Name */}
            <div className={`${styles.group} ${styles.fullWidth}`}>
              <label htmlFor="ticketName">Ticket Name</label>
              <input
                id="ticketName"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. VIP Pass, Early Bird"
                required
              />
            </div>

            {/* Price */}
            <div className={styles.group}>
              <label htmlFor="ticketPrice">Price ($)</label>
              <input
                id="ticketPrice"
                type="number"
                name="price"
                step="0.01"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="49.99"
                required
              />
            </div>

            {/* Quantity */}
            <div className={styles.group}>
              <label htmlFor="ticketQuantity">Quantity</label>
              <input
                id="ticketQuantity"
                type="number"
                name="quantity"
                min="1"
                value={form.quantity}
                onChange={handleChange}
                placeholder="100"
                required
              />
            </div>

            {/* Event ID (Create mode only) */}
            {!isEdit && (
              <div className={`${styles.group} ${styles.fullWidth}`}>
                <label htmlFor="eventId">Event ID</label>
                <select
                  id="eventId"
                  name="eventId"
                  value={form.eventId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Event</option>

                  {events.map((event) => (
                    <option key={event.id} value={event.id}>
                      {event.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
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
              {loading ? "Saving..." : isEdit ? "Update Ticket" : "Save Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}