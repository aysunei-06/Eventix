import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

import ticketTypeService from "../../../services/ticketTypeService";
import TicketTypeModal from "../../components/TicketTypeModal/TicketTypeModal";

import styles from "./TicketTypes.module.css";

export default function TicketTypes() {

    const [ticketTypes, setTicketTypes] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedTicketType, setSelectedTicketType] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        loadTicketTypes();
    }, []);

    const loadTicketTypes = async () => {
        try {
            const data = await ticketTypeService.getAll();
            setTicketTypes(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await ticketTypeService.getById(id);

            setSelectedTicketType(data);
            setIsEdit(true);
            setOpenModal(true);

        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {

            if (!window.confirm("Delete this ticket type?"))
                return;

            await ticketTypeService.delete(id);

            loadTicketTypes();

        } catch (err) {
            console.error(err);
        }
    };

    const filtered = ticketTypes.filter(x =>
        x.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className={styles.ticketTypes}>

            <div className={styles.header}>

                <div>

                    <h1>Ticket Types</h1>

                    <p>
                        Manage all ticket types.
                    </p>

                </div>

                <button
                    className={styles.createBtn}
                    onClick={() => {

                        setSelectedTicketType(null);
                        setIsEdit(false);
                        setOpenModal(true);

                    }}
                >
                    <Plus size={18} />

                    Create Ticket Type

                </button>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search ticket type..."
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
                            <th>Price</th>
                            <th>Remaining</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filtered.length > 0 ? (

                            filtered.map(ticket => (

                                <tr key={ticket.id}>

                                    <td>{ticket.name}</td>

                                    <td>
                                        ${ticket.price}
                                    </td>

                                    <td>
                                        {ticket.remainingQuantity}
                                    </td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.editBtn}
                                                onClick={() => handleEdit(ticket.id)}
                                            >
                                                <Pencil size={18}/>
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(ticket.id)}
                                            >
                                                <Trash2 size={18}/>
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="4"
                                    style={{
                                        textAlign:"center",
                                        padding:"40px"
                                    }}
                                >
                                    No ticket types found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <TicketTypeModal

                open={openModal}

                onClose={() => {

                    setOpenModal(false);
                    loadTicketTypes();

                }}

                ticketType={selectedTicketType}

                isEdit={isEdit}

            />

        </div>

    );
}