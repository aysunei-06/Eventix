import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import cartService from "../../services/cartService";

import styles from "./Checkout.module.css";

export default function Checkout() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  const fee = 2;

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {

    try {

      const data = await cartService.getCart();

      setCart(data);

    } catch (err) {

      console.log(err);

    }

  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const total = subtotal + fee;

  return (
  <>
    <Navbar />

    <section className={styles.page}>

      <div className="container">

        <div className={styles.wrapper}>

          <div className={styles.left}>

            <h1>Checkout</h1>

            <div className={styles.form}>

              <input
                type="text"
                placeholder="Full Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="tel"
                placeholder="Phone Number"
              />

              <textarea
                rows="5"
                placeholder="Additional Notes (Optional)"
              ></textarea>

            </div>

          </div>

          <div className={styles.right}>

            <h2>Order Summary</h2>

            {cart.map((item) => (

              <div
                key={item.seatId}
                className={styles.item}
              >

                <div>

                  <strong>
                    {item.eventName}
                  </strong>

                  <p>

                    Seat {item.row}
                    {item.number}

                  </p>

                </div>

                <span>

                  {item.price} ₼

                </span>

              </div>

            ))}

            <div className={styles.summaryRow}>

              <span>Subtotal</span>

              <strong>{subtotal} ₼</strong>

            </div>

            <div className={styles.summaryRow}>

              <span>Service Fee</span>

              <strong>{fee} ₼</strong>

            </div>

            <div className={styles.total}>

              <span>Total</span>

              <strong>{total} ₼</strong>

            </div>

            <button
              className={styles.payBtn}
              onClick={() => navigate("/payment")}
            >
              Continue to Payment
            </button>

          </div>

        </div>

      </div>

    </section>

    <Footer />

  </>
);
}