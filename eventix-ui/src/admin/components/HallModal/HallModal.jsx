import { useEffect, useState } from "react";

import hallService from "../../../services/hallService";
import venueService from "../../../services/venueService";

import styles from "./HallModal.module.css";

export default function HallModal({
    open,
    onClose,
    isEdit,
    hall
}) {

    const emptyForm = {
        name: "",
        capacity: "",
        venueId: ""
    };

    const [formData, setFormData] = useState(emptyForm);
    const [venues, setVenues] = useState([]);

    useEffect(() => {

        if (!open) return;

        loadVenues();

        if (isEdit && hall) {

            setFormData({
                name: hall.name || "",
                capacity: hall.capacity || "",
                venueId: hall.venueId || ""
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

        setFormData(prev => ({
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

                await hallService.update(hall.id, {
                    id: hall.id,
                    ...data
                });

            } else {

                await hallService.create(data);

            }

            onClose();

        } catch (err) {

            console.error(err);

        }

    };

    if (!open) return null;

    return (

        <div className={styles.overlay}>

            <div className={styles.modal}>

                <div className={styles.header}>

                    <h2>
                        {isEdit ? "Edit Hall" : "Create Hall"}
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

                        <label>Hall Name</label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Main Hall"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Capacity</label>

                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleChange}
                            placeholder="1000"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Venue</label>

                        <select
                            name="venueId"
                            value={formData.venueId}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select Venue
                            </option>

                            {venues.map(v => (

                                <option
                                    key={v.id}
                                    value={v.id}
                                >
                                    {v.name}
                                </option>

                            ))}

                        </select>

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
                        {isEdit ? "Update Hall" : "Save Hall"}
                    </button>

                </div>

            </div>

        </div>

    );

}