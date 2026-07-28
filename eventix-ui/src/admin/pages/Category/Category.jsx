import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./Category.module.css";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../../services/categoryService";

import CategoryModal from "../../components/CategoryModal/CategoryModal";
import DeleteModal from "../../components/DeleteModal/DeleteModal";


export default function Category() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (category) => {
    try {
      if (category.id) {
        await updateCategory(category.id, {
          name: category.name,
        });
      } else {
        await createCategory({
          name: category.name,
        });
      }

      setOpen(false);
      setSelectedCategory(null);

      loadCategories();
    } catch (error) {
      console.error(error);
    }
  };

const confirmDelete = async () => {
  try {
    await deleteCategory(deleteId);

    setDeleteOpen(false);
    setDeleteId(null);

    loadCategories();
  } catch (error) {
    console.error(error);
  }
};

  const filteredCategories = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Categories</h1>
          <p>Manage all event categories</p>
        </div>

        <button
          className={styles.addBtn}
          onClick={() => {
            setSelectedCategory(null);
            setOpen(true);
          }}
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.search}>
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
              <th>ID</th>
              <th>Name</th>
              <th width="150">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.name}</td>

                  <td>
                    <div className={styles.actions}>
                      <button
                        className={styles.edit}
                        onClick={() => {
                          setSelectedCategory(item);
                          setOpen(true);
                        }}
                      >
                        <Pencil size={17} />
                      </button>

                    <button
                        className={styles.delete}
                        onClick={() => {
                            setDeleteId(item.id);
                            setDeleteOpen(true);
                        }}
                        >
                        <Trash2 size={17} />
                    </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className={styles.empty}>
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <CategoryModal
        open={open}
        category={selectedCategory}
        onClose={() => {
          setOpen(false);
          setSelectedCategory(null);
        }}
        onSave={handleSave}
      />
      <DeleteModal
        open={deleteOpen}
        onClose={() => {
            setDeleteOpen(false);
            setDeleteId(null);
        }}
        onConfirm={confirmDelete}
        />
    </div>
  );
}