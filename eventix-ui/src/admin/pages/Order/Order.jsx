import { useEffect, useState } from "react";
import { Search, Eye, Trash2 } from "lucide-react";

import orderService from "../../../services/orderService";
import OrderDetailModal from "../../components/OrderDetailModal/OrderDetailModal";

import styles from "./Order.module.css";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const data = await orderService.getAll();
            setOrders(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleView = async (id) => {

        console.log("Clicked:", id);

        try {

            const data = await orderService.getById(id);

            console.log(data);

            setSelectedOrder(data);

            setOpenModal(true);

        } catch (err) {

            console.log(err);

        }

    }
    const handleDelete = async (id) => {
        try {
            if (!window.confirm("Cancel this order?")) return;

            await orderService.delete(id);
            loadOrders();
        } catch (error) {
            console.error(error);
        }
    };

    const filteredOrders = orders.filter((order) =>
        order.id.toLowerCase().includes(search.toLowerCase())
    );

    const getStatusClass = (status) => {
        switch (status) {
            case 0:
                return styles.pending;
            case 1:
                return styles.paid;
            case 2:
                return styles.completed;
            case 3:
                return styles.cancelled;
            default:
                return styles.pending;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 0:
                return "Pending";
            case 1:
                return "Paid";
            case 2:
                return "Completed";
            case 3:
                return "Cancelled";
            default:
                return "Pending";
        }
    };

    return (
        <div className={styles.orders}>

            <div className={styles.header}>
                <div>
                    <h1>Orders</h1>
                    <p>Manage customer orders.</p>
                </div>
            </div>

            <div className={styles.toolbar}>
                <div className={styles.searchBox}>
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search order..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.tableCard}>

                <table>

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Total Price</th>
                            <th>Status</th>
                            <th>Order Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredOrders.length > 0 ? (

                            filteredOrders.map((order) => (

                                <tr key={order.id}>

                                    <td>{order.id.slice(0, 8)}...</td>

                                    <td>${order.totalPrice}</td>

                                    <td>
                                        <span className={getStatusClass(order.status)}>
                                            {getStatusText(order.status)}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(order.orderDate).toLocaleDateString()}
                                    </td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.viewBtn}
                                                onClick={() => handleView(order.id)}
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(order.id)}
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
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No orders found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <OrderDetailModal
                open={openModal}
                order={selectedOrder}
                onClose={() => setOpenModal(false)}
            />

        </div>
    );
}