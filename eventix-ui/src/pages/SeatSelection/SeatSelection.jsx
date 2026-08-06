import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import seatService from "../../services/seatService";
import cartService from "../../services/cartService";
import styles from "./SeatSelection.module.css";

export default function SeatSelection() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [seatData, setSeatData] = useState([]);
  const [selected, setSelected] = useState([]);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [seconds, setSeconds] = useState(600);

  const fee = 2;

  useEffect(() => {
    loadSeats();
  }, []);

  useEffect(() => {

    const interval = setInterval(() => {

      setSeconds(prev => {

        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  const loadSeats = async () => {
    try {
      const data = await seatService.getSeatsByEvent(id);

      console.log("Seats:", data);

      const grouped = groupSeats(data);

      console.log("Grouped:", grouped);

      setSeatData(grouped);
    } catch (err) {
      console.log(err);
    }
  };

  const groupSeats = (seats) => {

    const groups = {};

    seats.forEach((seat) => {

      if (!groups[seat.ticketType]) {

        groups[seat.ticketType] = {

          title: seat.ticketType,
          color:
            seat.ticketType === "VIP"
              ? "vip"
              : seat.ticketType === "Premium"
                ? "gold"
                : "standard",
          price: seat.price,
          seats: [],

        };

      }

      groups[seat.ticketType].seats.push({

        id: seat.id,
        row: seat.row,
        number: seat.number,
        sold: !seat.isAvailable,

      });

    });

    return Object.values(groups);

  };

  const toggleSeat = (seat, price) => {

    if (seat.sold) return;

    const exists = selected.find(
      x => x.id === seat.id
    );

    if (exists) {

      setSelected(
        selected.filter(
          x => x.id !== seat.id
        )
      );

    } else {

      setSelected([
        ...selected,
        {
          ...seat,
          price,
        },
      ]);

    }

  };

  const total = selected.reduce(
    (sum, x) => sum + x.price,
    0
  );

  const grandTotal = total + fee;

  const handleContinue = async () => {

    if (selected.length === 0) {

      alert("Please select at least one seat.");

      return;

    }

    try {

      for (const seat of selected) {

        await cartService.addToCart(
          seat.id
        );

      }

      navigate("/cart");

    } catch (error) {

      console.log(error);

      console.log(error.response);

      console.log(error.response?.data);

      alert(error.response?.data?.message ?? "Failed to add seats to cart.");

    }

  };
  return (
    <>
      <Navbar />

      <section className={styles.page}>
        <div className={styles.container}>

          <div className={styles.left}>

            <div className={styles.screen}>
              SCREEN
            </div>

            {seatData.map((group) => (

              <div key={group.title}>

                <h3 className={styles.title}>
                  {group.title} • {group.price} ₼
                </h3>

                <div className={styles.row}>

                  {group.seats
                    .slice(0, Math.ceil(group.seats.length / 2))
                    .map((seat) => {

                      const active = selected.some(
                        x => x.id === seat.id
                      );

                      return (

                        <button
                          key={seat.id}
                          disabled={seat.sold}
                          onClick={() =>
                            toggleSeat(
                              seat,
                              group.price
                            )
                          }
                          onMouseEnter={() =>
                            setHoveredSeat({

                              ...seat,

                              price: group.price,

                              type: group.title,

                            })
                          }
                          onMouseLeave={() =>
                            setHoveredSeat(null)
                          }
                          className={`
                          ${styles.seat}
                          ${styles[group.color]}
                          ${seat.sold
                              ? styles.sold
                              : ""
                            }
                          ${active
                              ? styles.selected
                              : ""
                            }
                        `}
                        >

                          {seat.row}
                          {seat.number}

                        </button>

                      );

                    })}

                  <div className={styles.aisle}></div>

                  {group.seats
                    .slice(Math.ceil(group.seats.length / 2))
                    .map((seat) => {

                      const active = selected.some(
                        x => x.id === seat.id
                      );

                      return (

                        <button
                          key={seat.id}
                          disabled={seat.sold}
                          onClick={() =>
                            toggleSeat(
                              seat,
                              group.price
                            )
                          }
                          onMouseEnter={() =>
                            setHoveredSeat({

                              ...seat,

                              price: group.price,

                              type: group.title,

                            })
                          }
                          onMouseLeave={() =>
                            setHoveredSeat(null)
                          }
                          className={`
                          ${styles.seat}
                          ${styles[group.color]}
                          ${seat.sold
                              ? styles.sold
                              : ""
                            }
                          ${active
                              ? styles.selected
                              : ""
                            }
                        `}
                        >

                          {seat.row}
                          {seat.number}

                        </button>

                      );

                    })}

                </div>

                {hoveredSeat && (

                  <div className={styles.tooltip}>

                    <strong>

                      {hoveredSeat.row}
                      {hoveredSeat.number}

                    </strong>

                    <span>
                      {hoveredSeat.type}
                    </span>

                    <span>
                      {hoveredSeat.price} ₼
                    </span>

                  </div>

                )}

              </div>

            ))}

            <div className={styles.legend}>

              <div>
                <span className={styles.vipBox}></span>
                VIP
              </div>

              <div>
                <span className={styles.goldBox}></span>
                Gold
              </div>

              <div>
                <span className={styles.standardBox}></span>
                Standard
              </div>

              <div>
                <span className={styles.selectedBox}></span>
                Selected
              </div>

              <div>
                <span className={styles.soldBox}></span>
                Sold
              </div>

            </div>

          </div>
          {/* RIGHT PANEL */}

          <div className={styles.right}>

            <div className={styles.timer}>

              <h3>Reservation Time</h3>

              <span>

                {Math.floor(seconds / 60)}:

                {String(seconds % 60).padStart(2, "0")}

              </span>

            </div>

            <h2>Selected Seats</h2>

            {selected.length === 0 && (

              <p className={styles.empty}>
                No seat selected.
              </p>

            )}

            {selected.map((seat) => (

              <div
                key={seat.id}
                className={styles.card}
              >

                <div>

                  <strong>
                    {seat.row}
                    {seat.number}
                  </strong>

                  <small>
                    {seat.price} ₼
                  </small>

                </div>

              </div>

            ))}

            <div className={styles.summary}>

              <div className={styles.summaryRow}>

                <span>Subtotal</span>

                <strong>{total} ₼</strong>

              </div>

              <div className={styles.summaryRow}>

                <span>Service Fee</span>

                <strong>{fee} ₼</strong>

              </div>

              <div className={styles.total}>

                <span>Total</span>

                <strong>{grandTotal} ₼</strong>

              </div>

            </div>

            <button
              className={styles.cartBtn}
              onClick={handleContinue}
            >
              Continue
            </button>

          </div>

        </div>

      </section>

      <Footer />

    </>

  );
}