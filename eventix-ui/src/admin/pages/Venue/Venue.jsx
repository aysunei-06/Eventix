import { useEffect, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import venueService from "../../../services/venueService";
import VenueModal from "../../components/VenueModal/VenueModal";

import styles from "./Venue.module.css";

export default function Venue() {

    const [venues, setVenues] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedVenue, setSelectedVenue] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadVenues();
    }, []);

    const loadVenues = async () => {
        try {
            const data = await venueService.getAll();
            setVenues(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await venueService.getById(id);

            setSelectedVenue(data);
            setIsEdit(true);
            setOpenModal(true);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {

            if (!window.confirm("Delete this venue?"))
                return;

            await venueService.delete(id);

            loadVenues();

        } catch (error) {
            console.error(error);
        }
    };

    const filteredVenues = venues.filter((venue) =>
        venue.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className={styles.venues}>

            <div className={styles.header}>

                <div>

                    <h1>Venues</h1>

                    <p>Manage all venues.</p>

                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {
                        setSelectedVenue(null);
                        setIsEdit(false);
                        setOpenModal(true);
                    }}
                >
                    Create Venue
                </button>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search venue..."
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
                            <th>Address</th>
                            <th>City</th>
                            <th>Capacity</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredVenues.length > 0 ? (

                            filteredVenues.map((venue) => (

                                <tr key={venue.id}>

                                    <td>{venue.name}</td>
                                    <td>{venue.address}</td>
                                    <td>{venue.city}</td>
                                    <td>{venue.capacity}</td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.editBtn}
                                                onClick={() => handleEdit(venue.id)}
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(venue.id)}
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
                                    colSpan={5}
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No venues found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <VenueModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    loadVenues();
                }}
                isEdit={isEdit}
                venue={selectedVenue}
            />

        </div>

    );

}