import { useEffect, useState } from "react";
import ticketTypeService from "../../../services/ticketTypeService";
import styles from "./TicketTypeModal.module.css";

export default function TicketTypeModal({ open, onClose, ticketType, isEdit }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    eventId: "",
  });

  useEffect(() => {
    if (ticketType) {
      setForm({
        name: ticketType.name,
        price: ticketType.price,
        quantity: ticketType.quantity,
        eventId: ticketType.eventId,
      });
    } else {
      setForm({
        name: "",
        price: "",
        quantity: "",
        eventId: "",
      });
    }
  }, [ticketType]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  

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
    console.error(err.response?.data || err);
  }
};

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>{isEdit ? "Edit Ticket Type" : "Create Ticket Type"}</h2>

        <form onSubmit={ handleSubmit }>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          {!isEdit && (
            <input
              type="text"
              name="eventId"
              placeholder="Event Id"
              value={form.eventId}
              onChange={handleChange}
              required
            />
          )}

          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className={styles.saveBtn}>
              {isEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}