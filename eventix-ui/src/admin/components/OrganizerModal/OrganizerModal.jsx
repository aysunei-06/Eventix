import { useEffect, useState } from "react";

import organizerService from "../../../services/organizerService";

import styles from "./OrganizerModal.module.css";

export default function OrganizerModal({
    open,
    onClose,
    isEdit,
    organizer
}) {

    const emptyForm = {
        companyName: "",
        description: "",
        logoUrl: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {

        if (!open) return;

        if (isEdit && organizer) {

            setFormData({
                companyName: organizer.companyName || "",
                description: organizer.description || "",
                logoUrl: organizer.logoUrl || ""
            });

        } else {

            setFormData(emptyForm);

        }

    }, [open, isEdit, organizer]);

    const handleChange = (e) => {

        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };

    const handleSubmit = async () => {

        try {

            if (isEdit) {

                await organizerService.update(organizer.id, {
                    id: organizer.id,
                    ...formData
                });

            } else {

                await organizerService.create(formData);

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
                        {isEdit ? "Edit Organizer" : "Create Organizer"}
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

                        <label>Company Name</label>

                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="Company name"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Description</label>

                        <textarea
                            rows={5}
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Organizer description"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Logo Url</label>

                        <input
                            type="text"
                            name="logoUrl"
                            value={formData.logoUrl}
                            onChange={handleChange}
                            placeholder="https://..."
                        />

                    </div>

                    {formData.logoUrl && (

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                marginTop: "10px"
                            }}
                        >

                            <img
                                src={formData.logoUrl}
                                alt="Preview"
                                style={{
                                    width: 120,
                                    height: 120,
                                    objectFit: "cover",
                                    borderRadius: 12,
                                    border: "1px solid #374151"
                                }}
                            />

                        </div>

                    )}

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
                        {isEdit ? "Update Organizer" : "Save Organizer"}
                    </button>

                </div>

            </div>

        </div>

    );

}