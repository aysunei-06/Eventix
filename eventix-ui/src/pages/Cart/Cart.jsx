import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import cartService from "../../services/cartService";

import styles from "./Cart.module.css";

export default function Cart() {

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

  const removeSeat = async (seatId) => {

    try {

      await cartService.removeFromCart(seatId);

      loadCart();

    } catch (err) {

      console.log(err);

    }

  };

  const clearCart = async () => {

    try {

      await cartService.clearCart();

      setCart([]);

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

            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (

              <div className={styles.empty}>

                <h2>Your cart is empty.</h2>

                <button
                  onClick={() => navigate("/events")}
                >
                  Browse Events
                </button>

              </div>

            ) : (

              cart.map((item) => (

                <div
                  key={item.seatId}
                  className={styles.card}
                >

                  <div>

                    <h3>{item.eventName}</h3>

                    <p>

                      Seat {item.row}
                      {item.number}

                    </p>

                    <small>

                      {item.ticketType}

                    </small>

                  </div>

                  <div className={styles.rightSide}>

                    <strong>

                      {item.price} ₼

                    </strong>

                    <button
                      onClick={() =>
                        removeSeat(item.seatId)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>
                  <div className={styles.summary}>

            <h2>Order Summary</h2>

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
              className={styles.checkoutBtn}
              disabled={cart.length === 0}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <button
              className={styles.clearBtn}
              disabled={cart.length === 0}
              onClick={clearCart}
            >
              Clear Cart
            </button>

          </div>

        </div>

      </div>

    </section>

    <Footer />

  </>
);
}