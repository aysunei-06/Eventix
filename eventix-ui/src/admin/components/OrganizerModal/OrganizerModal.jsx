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
        logo: null
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {

        if (!open) return;

        if (isEdit && organizer) {

            setFormData({
                companyName: organizer.companyName || "",
                description: organizer.description || "",
                logo: null
            });

        } else {

            setFormData(emptyForm);

        }

    }, [open, isEdit, organizer]);

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));

    };

    const handleSubmit = async () => {
        try {

            const data = new FormData();

            data.append("companyName", formData.companyName);
            data.append("description", formData.description);

            if (formData.logo) {
                data.append("logo", formData.logo);
            }

            if (isEdit) {

                await organizerService.update(
                    organizer.id,
                    data
                );

            } else {

                await organizerService.create(data);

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

                        <label>Logo</label>

                        <input
                            type="file"
                            name="logo"
                            accept="image/*"
                            onChange={handleChange}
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