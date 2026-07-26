import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./SeatSelection.module.css";

const seatData = [
  {
    title: "VIP",
    color: "vip",
    price: 100,
    seats: [
      { id: 1, row: "A", number: 1, sold: false },
      { id: 2, row: "A", number: 2, sold: false },
      { id: 3, row: "A", number: 3, sold: true },
      { id: 4, row: "A", number: 4, sold: false },
      { id: 5, row: "A", number: 5, sold: false },
      { id: 6, row: "A", number: 6, sold: false },
      { id: 7, row: "A", number: 7, sold: false },
      { id: 8, row: "A", number: 8, sold: false },
    ],
  },
  {
    title: "Gold",
    color: "gold",
    price: 70,
    seats: [
      { id: 9, row: "B", number: 1, sold: false },
      { id: 10, row: "B", number: 2, sold: false },
      { id: 11, row: "B", number: 3, sold: false },
      { id: 12, row: "B", number: 4, sold: true },
      { id: 13, row: "B", number: 5, sold: false },
      { id: 14, row: "B", number: 6, sold: false },
      { id: 15, row: "B", number: 7, sold: false },
      { id: 16, row: "B", number: 8, sold: false },
    ],
  },
  {
    title: "Standard",
    color: "standard",
    price: 40,
    seats: [
      { id: 17, row: "C", number: 1, sold: false },
      { id: 18, row: "C", number: 2, sold: false },
      { id: 19, row: "C", number: 3, sold: false },
      { id: 20, row: "C", number: 4, sold: false },
      { id: 21, row: "C", number: 5, sold: false },
      { id: 22, row: "C", number: 6, sold: true },
      { id: 23, row: "C", number: 7, sold: false },
      { id: 24, row: "C", number: 8, sold: false },
    ],
  },
];

export default function SeatSelection() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState([]);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [seconds, setSeconds] = useState(600);

  const fee = 2;

  const toggleSeat = (seat, price) => {
    if (seat.sold) return;

    const exists = selected.find((x) => x.id === seat.id);

    if (exists) {
      setSelected(selected.filter((x) => x.id !== seat.id));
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

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleContinue = () => {
    if (selected.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    navigate("/cart");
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

                  {/* LEFT SIDE */}

                  {group.seats
                    .slice(0, 4)
                    .map((seat) => {

                      const active = selected.some(
                        (x) => x.id === seat.id
                      );

                      return (
                        <button
                          key={seat.id}
                          disabled={seat.sold}
                          onClick={() =>
                            toggleSeat(seat, group.price)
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
                            ${
                              seat.sold
                                ? styles.sold
                                : ""
                            }
                            ${
                              active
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

                  {/* RIGHT SIDE */}

                  {group.seats
                    .slice(4)
                    .map((seat) => {

                      const active = selected.some(
                        (x) => x.id === seat.id
                      );

                      return (
                        <button
                          key={seat.id}
                          disabled={seat.sold}
                          onClick={() =>
                            toggleSeat(seat, group.price)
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
                            ${
                              seat.sold
                                ? styles.sold
                                : ""
                            }
                            ${
                              active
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