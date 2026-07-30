import { useEffect, useState } from "react";

import venueService from "../../../services/venueService";

import styles from "./VenueModal.module.css";

export default function VenueModal({
    open,
    onClose,
    isEdit,
    venue
}) {

    const emptyForm = {
        name: "",
        address: "",
        city: "",
        capacity: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {

        if (!open) return;

        if (isEdit && venue) {

            setFormData({
                name: venue.name || "",
                address: venue.address || "",
                city: venue.city || "",
                capacity: venue.capacity || ""
            });

        } else {

            setFormData(emptyForm);

        }

    }, [open, isEdit, venue]);

    const handleChange = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };

    const handleSubmit = async () => {

        try {

            const data = {
                ...formData,
                capacity: Number(formData.capacity)
            };

            if (isEdit) {

                await venueService.update(venue.id, {
                    id: venue.id,
                    ...data
                });

            } else {

                await venueService.create(data);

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
                        {isEdit ? "Edit Venue" : "Create Venue"}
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

                        <label>Name</label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Venue name"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Address</label>

                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Venue address"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>City</label>

                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="City"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Capacity</label>

                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleChange}
                            placeholder="5000"
                        />

                    </div>

                </div>

                <div className={styles.footer}>

                    <button
                        className={styles.cancelBtn}
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className={styles.saveBtn}
                        onClick={handleSubmit}
                    >
                        {isEdit ? "Update Venue" : "Save Venue"}
                    </button>

                </div>

            </div>

        </div>

    );

}