import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import orderService from "../../services/orderService";

import styles from "./MyTickets.module.css";

export default function MyTickets() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await orderService.getMyOrders();

      console.log(data);

      setOrders(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <section className={styles.page}>
        <div className="container">

          <h1>My Tickets</h1>

          <div className={styles.empty}>
            <p>You don't have any tickets yet.</p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}