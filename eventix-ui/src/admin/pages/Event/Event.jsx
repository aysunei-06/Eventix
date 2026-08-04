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
            setEvents(Array.isArray(data) ? data : data.data || []);
        } catch (error) {
            console.error("Failed to fetch events:", error);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await eventService.getById(id);
            setSelectedEvent(data);
            setIsEdit(true);
            setOpenModal(true);
        } catch (error) {
            console.error("Failed to fetch event details:", error);
        }
    };

    const handleDelete = async (id) => {
        try {

            console.log("Deleting:", id);

            const result = await eventService.delete(id);

            console.log("Delete result:", result);

            await loadEvents();

        } catch (error) {

            console.log(error);
            console.log(error.response);

        }
    };
    const filteredEvents = events.filter((event) =>
        event.name?.toLowerCase().includes(search.toLowerCase())
    );

    const renderStatusBadge = (event) => {
        const isPublished = event.isPublished ?? event.published ?? true;

        return (
            <span
                className={`${styles.statusBadge} ${isPublished ? styles.statusActive : styles.statusCancelled
                    }`}
            >
                {isPublished ? "Published" : "Draft"}
            </span>
        );
    };

    return (
        <div className={styles.events}>
            <div className={styles.header}>
                <div>
                    <h1>Events</h1>
                    <p>Manage all events from here.</p>
                </div>

                <button
                    type="button"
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
                                            src={
                                                event.posterUrl
                                                    ? `https://localhost:7192${event.posterUrl}`
                                                    : "https://via.placeholder.com/100x60?text=No+Poster"
                                            }
                                            alt={event.name || "Event poster"}
                                            className={styles.poster}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "https://via.placeholder.com/100x60?text=No+Poster";
                                            }}
                                        />
                                    </td>

                                    <td>{event.name}</td>

                                    <td>{event.venueName || "N/A"}</td>

                                    <td>
                                        {event.startDate
                                            ? new Date(event.startDate).toLocaleDateString()
                                            : "N/A"}
                                    </td>

                                    <td>${event.minPrice ?? 0}</td>

                                    <td>{renderStatusBadge(event)}</td>

                                    <td>
                                        <div className={styles.actions}>
                                            <button
                                                type="button"
                                                className={styles.editBtn}
                                                onClick={() => handleEdit(event.id)}
                                                aria-label="Edit event"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                type="button"
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(event.id)}
                                                aria-label="Delete event"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className={styles.noEvents}>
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