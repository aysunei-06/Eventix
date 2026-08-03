import { useEffect, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import organizerService from "../../../services/organizerService";
import OrganizerModal from "../../components/OrganizerModal/OrganizerModal";

import styles from "./Organizer.module.css";

export default function Organizer() {

    const [organizers, setOrganizers] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedOrganizer, setSelectedOrganizer] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadOrganizers();
    }, []);

    const loadOrganizers = async () => {
        try {

            const data = await organizerService.getAll();
            setOrganizers(data);

        } catch (err) {

            console.error(err);

        }
    };

    const handleEdit = async (id) => {

        try {

            const data = await organizerService.getById(id);

            setSelectedOrganizer(data);
            setIsEdit(true);
            setOpenModal(true);

        } catch (err) {

            console.error(err);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this organizer?"))
            return;

        try {

            await organizerService.delete(id);

            loadOrganizers();

        } catch (err) {

            console.error(err);

        }

    };

    const filteredOrganizers = organizers.filter((x) =>
        x.companyName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className={styles.organizers}>

            <div className={styles.header}>

                <div>

                    <h1>Organizers</h1>

                    <p>Manage all organizers.</p>

                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {

                        setSelectedOrganizer(null);
                        setIsEdit(false);
                        setOpenModal(true);

                    }}
                >
                    Create Organizer
                </button>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search organizer..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <div className={styles.tableCard}>

                <table>

                    <thead>

                        <tr>

                            <th>Logo</th>
                            <th>Company</th>
                            <th>Verified</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredOrganizers.length > 0 ? (

                            filteredOrganizers.map((organizer) => (

                                <tr key={organizer.id}>

                                    <td>

                                        <img
                                            src={
                                                organizer.logoUrl
                                                    ? organizer.logoUrl.startsWith("http")
                                                        ? organizer.logoUrl
                                                        : `https://localhost:7192${organizer.logoUrl}`
                                                    : "https://placehold.co/60x60"
                                            }
                                            alt={organizer.companyName}
                                            style={{
                                                width: 60,
                                                height: 60,
                                                borderRadius: 10,
                                                objectFit: "cover"
                                            }}
                                        />
                                    </td>

                                    <td>{organizer.companyName}</td>

                                    <td>

                                        {organizer.isVerified
                                            ? "✅ Verified"
                                            : "❌ No"}

                                    </td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.editBtn}
                                                onClick={() =>
                                                    handleEdit(organizer.id)
                                                }
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() =>
                                                    handleDelete(organizer.id)
                                                }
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
                                    colSpan={4}
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No organizers found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <OrganizerModal
                open={openModal}
                onClose={() => {

                    setOpenModal(false);
                    loadOrganizers();

                }}
                isEdit={isEdit}
                organizer={selectedOrganizer}
            />

        </div>

    );

}