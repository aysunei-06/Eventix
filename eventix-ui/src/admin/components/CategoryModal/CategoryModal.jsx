import { useEffect, useState } from "react";

import categoryService from "../../../services/categoryService";

import styles from "./CategoryModal.module.css";

export default function CategoryModal({
    open,
    onClose,
    isEdit,
    category
}) {

    const emptyForm = {
        name: "",
        description: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {

        if (!open) return;

        if (isEdit && category) {

            setFormData({
                name: category.name || "",
                description: category.description || ""
            });

        } else {

            setFormData(emptyForm);

        }

    }, [open, isEdit, category]);

    const handleChange = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };

    const handleSubmit = async () => {

        try {

            if (isEdit) {

                await categoryService.update(category.id, {
                    id: category.id,
                    ...formData
                });

            } else {

                await categoryService.create(formData);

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
                        {isEdit ? "Edit Category" : "Create Category"}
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
                            placeholder="Category name"
                        />

                    </div>

                    <div className={styles.group}>

                        <label>Description</label>

                        <textarea
                            rows="4"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Category description"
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
                        {isEdit ? "Update Category" : "Save Category"}
                    </button>

                </div>

            </div>

        </div>

    );

}