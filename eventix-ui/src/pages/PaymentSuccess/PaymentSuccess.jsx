import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import paymentService from "../../services/paymentService";

export default function PaymentSuccess() {

  const [params] = useSearchParams();
  const navigate = useNavigate();

 useEffect(() => {
  const confirm = async () => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");

    if (!sessionId) return;

    await paymentService.confirm(sessionId);
  };

  confirm();
}, []);
  return (
    <div className={styles.page}>
  <div className={styles.card}>

    <div className={styles.icon}>
      ✓
    </div>

    <h1 className={styles.title}>
      Payment Successful
    </h1>

    <p className={styles.text}>
      Your payment has been completed successfully.
      Your tickets are now ready.
    </p>

    <div className={styles.info}>

      <div className={styles.infoRow}>
        <span className={styles.label}>Status</span>
        <span className={styles.value}>Paid</span>
      </div>

      <div className={styles.infoRow}>
        <span className={styles.label}>Tickets</span>
        <span className={styles.value}>Issued</span>
      </div>

    </div>

    <button
      className={styles.button}
      onClick={() => navigate("/profile")}
    >
      Go to My Tickets
    </button>

  </div>
</div>
  );

}