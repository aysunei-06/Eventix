import { useEffect, useState } from "react";
import { X, ChevronDown } from "lucide-react";

import styles from "./EventModal.module.css";

import eventService from "../../../services/eventService";
import categoryService from "../../../services/categoryService";
import venueService from "../../../services/venueService";
import hallService from "../../../services/hallService";
import organizerService from "../../../services/organizerService";

const emptyForm = {
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    poster: null,
    minPrice: "",
    isPublished: true,
    categoryId: "",
    organizerId: "",
    venueId: "",
    hallId: "",
    ticketSaleStart: "",
    ticketSaleEnd: "",
};

export default function EventModal({ open, onClose, isEdit, event }) {
    const [categories, setCategories] = useState([]);
    const [venues, setVenues] = useState([]);
    const [halls, setHalls] = useState([]);
    const [organizers, setOrganizers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        if (!open) return;

        const loadData = async () => {
            try {
                const [categoryData, venueData, hallData, organizerData] = await Promise.all([
                    categoryService.getAll(),
                    venueService.getAll(),
                    hallService.getAll(),
                    organizerService.getAll(),
                ]);

                setCategories(Array.isArray(categoryData) ? categoryData : categoryData.data || []);
                setVenues(Array.isArray(venueData) ? venueData : venueData.data || []);
                setHalls(Array.isArray(hallData) ? hallData : hallData.data || []);
                setOrganizers(Array.isArray(organizerData) ? organizerData : organizerData.data || []);
            } catch (error) {
                console.error("Failed to load reference data:", error);
            }
        };

        loadData();
    }, [open]);

    useEffect(() => {
        if (!open) return;

        if (isEdit && event) {
            setFormData({
                name: event.name || "",
                description: event.description || "",
                startDate: event.startDate ? event.startDate.slice(0, 16) : "",
                endDate: event.endDate ? event.endDate.slice(0, 16) : "",
                poster: null,
                minPrice: event.minPrice ?? "",
                isPublished: event.isPublished ?? event.published ?? true,
                categoryId: event.categoryId || "",
                organizerId: event.organizerId || "",
                venueId: event.venueId || "",
                hallId: event.hallId || "",
                ticketSaleStart: event.ticketSaleStart ? event.ticketSaleStart.slice(0, 16) : "",
                ticketSaleEnd: event.ticketSaleEnd ? event.ticketSaleEnd.slice(0, 16) : "",
            });
        } else {
            setFormData(emptyForm);
        }
    }, [open, isEdit, event]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && open) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;

        let parsedValue = value;
        if (files) {
            parsedValue = files[0];
        } else if (name === "isPublished") {
            parsedValue = value === "true";
        } else if (type === "number") {
            parsedValue = value === "" ? "" : Number(value);
        }

        setFormData((prev) => ({
            ...prev,
            [name]: parsedValue,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = new FormData();

            payload.append("name", formData.name);
            payload.append("description", formData.description);
            payload.append("startDate", formData.startDate);
            payload.append("endDate", formData.endDate);
            payload.append("minPrice", formData.minPrice);
            payload.append("isPublished", formData.isPublished);
            payload.append("categoryId", formData.categoryId);
            payload.append("organizerId", formData.organizerId);
            payload.append("venueId", formData.venueId);
            payload.append("hallId", formData.hallId);

            if (formData.ticketSaleStart) payload.append("ticketSaleStart", formData.ticketSaleStart);
            if (formData.ticketSaleEnd) payload.append("ticketSaleEnd", formData.ticketSaleEnd);

            if (formData.poster) {
                payload.append("poster", formData.poster);
            }

            if (isEdit) {
                payload.append("id", event.id);
                await eventService.update(event.id, payload);
            } else {
                await eventService.create(payload);
            }

            onClose();
        } catch (error) {
            console.error("Failed to save event:", error);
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
                <div className={styles.header}>
                    <div>
                        <h2>{isEdit ? "Edit Event" : "Create Event"}</h2>
                        <p className={styles.subtitle}>
                            {isEdit ? "Update event details" : "Fill in details to publish a new event"}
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

                <form onSubmit={handleSubmit}>
                    <div className={styles.body}>
                        <div className={`${styles.group} ${styles.fullWidth}`}>
                            <label htmlFor="eventName">Event Name</label>
                            <input
                                id="eventName"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter event name"
                                required
                            />
                        </div>

                        <div className={`${styles.group} ${styles.fullWidth}`}>
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="2"
                                placeholder="Brief event description..."
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="category">Category</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    id="category"
                                    name="categoryId"
                                    value={formData.categoryId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled hidden>
                                        Select Category
                                    </option>
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className={styles.selectArrow} size={14} />
                            </div>
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="organizer">Organizer</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    id="organizer"
                                    name="organizerId"
                                    value={formData.organizerId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled hidden>
                                        Select Organizer
                                    </option>
                                    {organizers.map((o) => (
                                        <option key={o.id} value={o.id}>
                                            {o.companyName}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className={styles.selectArrow} size={14} />
                            </div>
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="venue">Venue</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    id="venue"
                                    name="venueId"
                                    value={formData.venueId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled hidden>
                                        Select Venue
                                    </option>
                                    {venues.map((v) => (
                                        <option key={v.id} value={v.id}>
                                            {v.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className={styles.selectArrow} size={14} />
                            </div>
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="hall">Hall</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    id="hall"
                                    name="hallId"
                                    value={formData.hallId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled hidden>
                                        Select Hall
                                    </option>
                                    {halls.map((h) => (
                                        <option key={h.id} value={h.id}>
                                            {h.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className={styles.selectArrow} size={14} />
                            </div>
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="startDate">Event Start Date</label>
                            <input
                                id="startDate"
                                type="datetime-local"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="endDate">Event End Date</label>
                            <input
                                id="endDate"
                                type="datetime-local"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="ticketSaleStart">Ticket Sale Start</label>
                            <input
                                id="ticketSaleStart"
                                type="datetime-local"
                                name="ticketSaleStart"
                                value={formData.ticketSaleStart}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="ticketSaleEnd">Ticket Sale End</label>
                            <input
                                id="ticketSaleEnd"
                                type="datetime-local"
                                name="ticketSaleEnd"
                                value={formData.ticketSaleEnd}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={`${styles.group} ${styles.fullWidth}`}>
                            <label htmlFor="poster">Poster Image</label>
                            <input
                                id="poster"
                                type="file"
                                name="poster"
                                accept="image/*"
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="minPrice">Minimum Price ($)</label>
                            <input
                                id="minPrice"
                                type="number"
                                name="minPrice"
                                min="0"
                                step="0.01"
                                value={formData.minPrice}
                                onChange={handleChange}
                                placeholder="0.00"
                                required
                            />
                        </div>

                        <div className={styles.group}>
                            <label htmlFor="isPublished">Status</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    id="isPublished"
                                    name="isPublished"
                                    value={formData.isPublished ? "true" : "false"}
                                    onChange={handleChange}
                                >
                                    <option value="true">Published</option>
                                    <option value="false">Draft / Unpublished</option>
                                </select>
                                <ChevronDown className={styles.selectArrow} size={14} />
                            </div>
                        </div>
                    </div>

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
                            {loading ? "Saving..." : isEdit ? "Update Event" : "Save Event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}