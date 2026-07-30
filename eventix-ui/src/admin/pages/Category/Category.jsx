import { useEffect, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import categoryService from "../../../services/categoryService";
import CategoryModal from "../../components/CategoryModal/CategoryModal";

import styles from "./Category.module.css";

export default function Category() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await categoryService.getAll();
            setCategories(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await categoryService.getById(id);

            setSelectedCategory(data);
            setIsEdit(true);
            setOpenModal(true);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            if (!window.confirm("Delete this category?")) return;

            await categoryService.delete(id);
            loadCategories();
        } catch (error) {
            console.error(error);
        }
    };

    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={styles.categories}>

            <div className={styles.header}>
                <div>
                    <h1>Categories</h1>
                    <p>Manage all categories.</p>
                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {
                        setSelectedCategory(null);
                        setIsEdit(false);
                        setOpenModal(true);
                    }}
                >
                    Create Category
                </button>
            </div>

            <div className={styles.toolbar}>
                <div className={styles.searchBox}>
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.tableCard}>
                <table>

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredCategories.length > 0 ? (

                            filteredCategories.map((category) => (

                                <tr key={category.id}>

                                    <td>{category.name}</td>
                                    <td>{category.description}</td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.editBtn}
                                                onClick={() => handleEdit(category.id)}
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(category.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td
                                    colSpan={3}
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No categories found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>
            </div>

            <CategoryModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    loadCategories();
                }}
                isEdit={isEdit}
                category={selectedCategory}
            />

        </div>
    );
}