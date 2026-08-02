import { useEffect, useState } from "react";

import styles from "./EventModal.module.css";

import eventService from "../../../services/eventService";
import categoryService from "../../../services/categoryService";
import venueService from "../../../services/venueService";
import hallService from "../../../services/hallService";
import organizerService from "../../../services/organizerService";

export default function EventModal({
    open,
    onClose,
    isEdit,
    event
}) {

    const [categories, setCategories] = useState([]);
    const [venues, setVenues] = useState([]);
    const [halls, setHalls] = useState([]);
    const [organizers, setOrganizers] = useState([]);

    const emptyForm = {
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        posterUrl: "",
        minPrice: "",
        status: 0,
        categoryId: "",
        organizerId: "",
        venueId: "",
        hallId: "",
        ticketSaleStart: "",
        ticketSaleEnd: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        if (open) {
            loadData();
        }
    }, [open]);
    useEffect(() => {
        console.log(formData);
    }, [formData]);

    useEffect(() => {

        if (!open) return;

        if (isEdit && event) {

            setFormData({
                name: event.name || "",
                description: event.description || "",
                startDate: event.startDate ? event.startDate.slice(0,16) : "",
                endDate: event.endDate ? event.endDate.slice(0,16) : "",
                posterUrl: event.posterUrl || "",
                minPrice: event.minPrice || "",
                status: event.status ?? 0,
                categoryId: event.categoryId || "",
                organizerId: event.organizerId || "",
                venueId: event.venueId || "",
                hallId: event.hallId || "",
                ticketSaleStart: event.ticketSaleStart ? event.ticketSaleStart.slice(0,16) : "",
                ticketSaleEnd: event.ticketSaleEnd ? event.ticketSaleEnd.slice(0,16) : ""
            });

        } else {

            setFormData(emptyForm);

        }

    }, [open, isEdit, event]);
    const loadData = async () => {

    try {

        const [
            categoryData,
            venueData,
            hallData,
            organizerData
        ] = await Promise.all([
            categoryService.getAll(),
            venueService.getAll(),
            hallService.getAll(),
            organizerService.getAll()
        ]);

        console.log(categoryData);
console.log(venueData);
console.log(hallData);
console.log(organizerData);

setCategories(Array.isArray(categoryData) ? categoryData : categoryData.data || []);
setVenues(Array.isArray(venueData) ? venueData : venueData.data || []);
setHalls(Array.isArray(hallData) ? hallData : hallData.data || []);
setOrganizers(Array.isArray(organizerData) ? organizerData : organizerData.data || []);

    } catch (error) {

        console.error(error);

    }

};
const handleChange = (e) => {
    console.log(e.target.name, e.target.value);

    setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
    }));
};

const handleSubmit = async () => {
    console.log(formData);

    try {
        const data = {
            ...formData,
            minPrice: Number(formData.minPrice),
            status: Number(formData.status)
        };

        if (isEdit) {
            await eventService.update(event.id, {
                id: event.id,
                ...data
            });
        } else {
            await eventService.create(data);
        }

        onClose();

    } catch (error) {
        console.error(error);
    }
};

if (!open) return null;
return (
    <div className={styles.overlay}>

        <div className={styles.modal}>

            <div className={styles.header}>

                <h2>
                    {isEdit ? "Edit Event" : "Create Event"}
                </h2>

                <button
                    className={styles.closeBtn}
                    onClick={onClose}
                >
                    ✕
                </button>

            </div>

            <div className={styles.body}>

                <div className={styles.group}>
                    <label>Event Name</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter event name"
                    />
                </div>

                <div className={styles.group}>
                    <label>Description</label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Enter description"
                    />
                </div>

                <div className={styles.group}>
                    <label>Category</label>

                    <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                    >
                        <option value="">Select Category</option>

                        {categories.map((category) => (

                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>

                        ))}

                    </select>

                </div>

                <div className={styles.group}>
                    <label>Organizer</label>

                    <select
                        name="organizerId"
                        value={formData.organizerId}
                        onChange={handleChange}
                    >
                        <option value="">Select Organizer</option>

                        {organizers.map((organizer) => (

                            <option
                                key={organizer.id}
                                value={organizer.id}
                            >
                                {organizer.companyName}
                            </option>

                        ))}

                    </select>

                </div>

                <div className={styles.group}>
                    <label>Venue</label>

                    <select
                        name="venueId"
                        value={formData.venueId}
                        onChange={handleChange}
                    >
                        <option value="">Select Venue</option>

                        {venues.map((venue) => (

                            <option
                                key={venue.id}
                                value={venue.id}
                            >
                                {venue.name}
                            </option>

                        ))}

                    </select>

                </div>

                <div className={styles.group}>
                    <label>Hall</label>

                    <select
                        name="hallId"
                        value={formData.hallId}
                        onChange={handleChange}
                    >
                        <option value="">Select Hall</option>

                        {halls.map((hall) => (

                            <option
                                key={hall.id}
                                value={hall.id}
                            >
                                {hall.name}
                            </option>

                        ))}

                    </select>

                </div>
                                <div className={styles.group}>
                    <label>Start Date</label>

                    <input
                        type="datetime-local"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.group}>
                    <label>End Date</label>

                    <input
                        type="datetime-local"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.group}>
                    <label>Ticket Sale Start</label>

                    <input
                        type="datetime-local"
                        name="ticketSaleStart"
                        value={formData.ticketSaleStart}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.group}>
                    <label>Ticket Sale End</label>

                    <input
                        type="datetime-local"
                        name="ticketSaleEnd"
                        value={formData.ticketSaleEnd}
                        onChange={handleChange}
                    />
                </div>

                <div className={styles.group}>
                    <label>Poster URL</label>

                    <input
                        type="text"
                        name="posterUrl"
                        value={formData.posterUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/poster.jpg"
                    />
                </div>

                <div className={styles.group}>
                    <label>Minimum Price</label>

                    <input
                        type="number"
                        name="minPrice"
                        value={formData.minPrice}
                        onChange={handleChange}
                        placeholder="50"
                    />
                </div>

                <div className={styles.group}>
                    <label>Status</label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value={0}>Upcoming</option>
                        <option value={1}>Active</option>
                        <option value={2}>Completed</option>
                        <option value={3}>Cancelled</option>
                    </select>
                </div>
                            </div>

            <div className={styles.footer}>

                <button
                    className={styles.cancelBtn}
                    type="button"
                    onClick={onClose}
                >
                    Cancel
                </button>

                <button
                    className={styles.saveBtn}
                    type="button"
                    onClick={handleSubmit}
                >
                    {isEdit ? "Update Event" : "Save Event"}
                </button>

            </div>

        </div>

    </div>
);
}