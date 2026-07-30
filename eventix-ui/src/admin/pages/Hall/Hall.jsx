import { useEffect, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import hallService from "../../../services/hallService";
import HallModal from "../../components/HallModal/HallModal";

import styles from "./Hall.module.css";

export default function Hall() {

    const [halls, setHalls] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedHall, setSelectedHall] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadHalls();
    }, []);

    const loadHalls = async () => {
        try {
            const data = await hallService.getAll();
            setHalls(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await hallService.getById(id);

            setSelectedHall(data);
            setIsEdit(true);
            setOpenModal(true);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this hall?"))
            return;

        try {

            await hallService.delete(id);

            loadHalls();

        } catch (err) {

            console.error(err);

        }
    };

    const filtered = halls.filter(x =>
        x.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className={styles.halls}>

            <div className={styles.header}>

                <div>

                    <h1>Halls</h1>

                    <p>Manage all halls.</p>

                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {
                        setSelectedHall(null);
                        setIsEdit(false);
                        setOpenModal(true);
                    }}
                >
                    Create Hall
                </button>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search hall..."
                    />

                </div>

            </div>

            <div className={styles.tableCard}>

                <table>

                    <thead>

                        <tr>

                            <th>Name</th>
                            <th>Capacity</th>
                            <th>Venue</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filtered.map(hall => (

                            <tr key={hall.id}>

                                <td>{hall.name}</td>
                                <td>{hall.capacity}</td>
                                <td>{hall.venue}</td>

                                <td>

                                    <div className={styles.actions}>

                                        <button
                                            className={styles.editBtn}
                                            onClick={() => handleEdit(hall.id)}
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                            className={styles.deleteBtn}
                                            onClick={() => handleDelete(hall.id)}
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            <HallModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    loadHalls();
                }}
                hall={selectedHall}
                isEdit={isEdit}
            />

        </div>

    );

}