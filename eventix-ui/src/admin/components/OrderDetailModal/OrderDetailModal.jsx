import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Typography,
} from "@mui/material";

import { X } from "lucide-react";

import styles from "./OrderDetailModal.module.css";

export default function OrderDetailModal({ open, onClose, order }) {

    if (!order) return null;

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
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle className={styles.header}>

                <Typography variant="h6">
                    Order Details
                </Typography>

                <IconButton onClick={onClose}>
                    <X size={20} />
                </IconButton>

            </DialogTitle>

            <DialogContent>

                <div className={styles.info}>

                    <div>
                        <span>Order ID</span>
                        <strong>{order.id}</strong>
                    </div>

                    <div>
                        <span>Status</span>
                        <strong>{getStatusText(order.status)}</strong>
                    </div>

                    <div>
                        <span>Order Date</span>
                        <strong>
                            {new Date(order.orderDate).toLocaleDateString()}
                        </strong>
                    </div>

                    <div>
                        <span>Total Price</span>
                        <strong>${order.totalPrice}</strong>
                    </div>

                </div>

                <table className={styles.table}>

                    <thead>

                        <tr>
                            <th>Seat</th>
                            <th>Event</th>
                            <th>Ticket Type</th>
                            <th>Price</th>
                        </tr>

                    </thead>

                    <tbody>

                        {order.orderItems.map((item, index) => (

                            <tr key={index}>

                                <td>{item.seatNumber}</td>

                                <td>{item.eventName}</td>

                                <td>{item.ticketType}</td>

                                <td>${item.price}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </DialogContent>

        </Dialog>
    );
}