import { X, Hash, Calendar, DollarSign, Tag, CheckCircle2, Clock, AlertCircle, XCircle } from "lucide-react";
import styles from "./OrderDetailModal.module.css";

export default function OrderDetailModal({ open, onClose, order }) {
  if (!open || !order) return null;

  // Status mapping with visual indicators
  const renderStatusBadge = (status) => {
    switch (status) {
      case 1:
        return (
          <span className={`${styles.badge} ${styles.badgePaid}`}>
            <CheckCircle2 size={12} /> Paid
          </span>
        );
      case 2:
        return (
          <span className={`${styles.badge} ${styles.badgeCompleted}`}>
            <CheckCircle2 size={12} /> Completed
          </span>
        );
      case 3:
        return (
          <span className={`${styles.badge} ${styles.badgeCancelled}`}>
            <XCircle size={12} /> Cancelled
          </span>
        );
      case 0:
      default:
        return (
          <span className={`${styles.badge} ${styles.badgePending}`}>
            <Clock size={12} /> Pending
          </span>
        );
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2>Order Details</h2>
            <p className={styles.subtitle}>Overview of customer order and items</p>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Body */}
        <div className={styles.body}>
          {/* Key Metric Cards */}
          <div className={styles.infoGrid}>
            <div className={styles.card}>
              <span className={styles.label}>
                <Hash size={12} /> Order ID
              </span>
              <strong className={styles.value}>#{order.id}</strong>
            </div>

            <div className={styles.card}>
              <span className={styles.label}>Status</span>
              <div>{renderStatusBadge(order.status)}</div>
            </div>

            <div className={styles.card}>
              <span className={styles.label}>
                <Calendar size={12} /> Date
              </span>
              <strong className={styles.value}>
                {order.orderDate
                  ? new Date(order.orderDate).toLocaleDateString()
                  : "N/A"}
              </strong>
            </div>

            <div className={styles.card}>
              <span className={styles.label}>
                <DollarSign size={12} /> Total Amount
              </span>
              <strong className={`${styles.value} ${styles.totalHighlight}`}>
                ${order.totalPrice?.toFixed(2) || "0.00"}
              </strong>
            </div>
          </div>

          {/* Line Items Table */}
          <div className={styles.tableWrapper}>
            <div className={styles.tableHeader}>
              <Tag size={14} /> Purchased Seats & Tickets
            </div>

            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Seat</th>
                  <th>Event</th>
                  <th>Ticket Type</th>
                  <th className={styles.textRight}>Price</th>
                </tr>
              </thead>
              <tbody>
                {order.orderItems && order.orderItems.length > 0 ? (
                  order.orderItems.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <span className={styles.seatBadge}>
                          {item.seatNumber || "N/A"}
                        </span>
                      </td>
                      <td className={styles.eventName}>{item.eventName}</td>
                      <td>
                        <span className={styles.ticketTypeBadge}>
                          {item.ticketType}
                        </span>
                      </td>
                      <td className={`${styles.textRight} ${styles.itemPrice}`}>
                        ${item.price?.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className={styles.emptyState}>
                      No ticket items found for this order.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button type="button" className={styles.closeModalBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}