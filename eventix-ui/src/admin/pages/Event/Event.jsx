import { useEffect, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

import eventService from "../../../services/eventService";
import EventModal from "../../components/EventModal/EventModal";

import styles from "./Event.module.css";

export default function Event() {

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [openModal, setOpenModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        try {
            const data = await eventService.getAll();
            setEvents(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await eventService.getById(id);

            setSelectedEvent(data);
            setIsEdit(true);
            setOpenModal(true);

        } catch (error) {
            console.error(error);
        }
        const data = await eventService.getById(id);

        console.log(data);
    };
    const handleDelete = async (id) => {
        try {
            if (!window.confirm("Are you sure you want to delete this event?"))
                return;

            await eventService.delete(id);
            loadEvents();
        } catch (error) {
            console.error(error);
        }
    };

    const filteredEvents = events.filter((event) =>
        event.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={styles.events}>

            <div className={styles.header}>

                <div>
                    <h1>Events</h1>
                    <p>Manage all events from here.</p>
                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {
                        setSelectedEvent(null);
                        setIsEdit(false);
                        setOpenModal(true);
                    }}
                >
                    Create Event
                </button>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <div className={styles.tableCard}>

                <table>

                    <thead>
                        <tr>
                            <th>Poster</th>
                            <th>Event</th>
                            <th>Venue</th>
                            <th>Date</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredEvents.length > 0 ? (

                            filteredEvents.map((event) => (

                                <tr key={event.id}>

                                    <td>
                                        <img
                                            src={event.posterUrl}
                                            alt={event.name}
                                            className={styles.poster}
                                        />
                                    </td>

                                    <td>{event.name}</td>

                                    <td>{event.venueName}</td>

                                    <td>
                                        {new Date(event.startDate).toLocaleDateString()}
                                    </td>

                                    <td>${event.minPrice}</td>

                                    <td>
                                        <span className={styles.active}>
                                            Active
                                        </span>
                                    </td>

                                    <td>

                                        <div className={styles.actions}>

                                           <button
                                                className={styles.editBtn}
                                                onClick={() => handleEdit(event.id)}
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(event.id)}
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
                                    colSpan="7"
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No events found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

           <EventModal
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    loadEvents();
                }}
                isEdit={isEdit}
                event={selectedEvent}
            />

        </div>
    );
}