import {
  CalendarDays,
  Users,
  ShoppingCart,
  DollarSign,
} from "lucide-react";

import StatCard from "../../components/StatCard/StatCard";
import styles from "./Dashboard.module.css";
import RevenueChart from "../../components/RevenueChart/RevenueChart";

export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back 👋 Here's what's happening today.</p>
        </div>

        <button className={styles.createBtn}>
          + Create Event
        </button>
      </div>

      <div className={styles.cards}>
        <StatCard
            title="Revenue"
            value="$24,580"
            icon={<DollarSign />}
            color="#A855F7"
            change="+18%"
        />

        <StatCard
            title="Events"
            value="124"
            icon={<CalendarDays />}
            color="#3B82F6"
            change="+9%"
        />

        <StatCard
            title="Users"
            value="1,250"
            icon={<Users />}
            color="#22C55E"
            change="+14%"
        />

        <StatCard
            title="Orders"
            value="356"
            icon={<ShoppingCart />}
            color="#F59E0B"
            change="+6%"
        />
      </div>

      <div className={styles.grid}>

      <div className={styles.bigCard}>

          <div className={styles.chartHeader}>
    
              <div>

                  <h3>Revenue Overview</h3>

                  <p>Last 7 months performance</p>

              </div>

              <span className={styles.live}>
                  ● Live
              </span>

          </div>

          <RevenueChart/>

      </div>

      <div className={styles.smallCard}>

        <div className={styles.cardTitle}>
          <h3>Upcoming Events</h3>

          <span>4 Events</span>
        </div>

        <div className={styles.eventCard}>

          <div>
            <h4>🎤 Rock Festival</h4>
            <p>Today • 18:30</p>
          </div>

          <strong>120 Left</strong>

          <div className={styles.progress}>
            <div style={{ width: "78%" }}></div>
          </div>

        </div>

        <div className={styles.eventCard}>

          <div>
            <h4>⚽ Football Match</h4>
            <p>Tomorrow • 20:00</p>
          </div>

          <strong>82% Sold</strong>

          <div className={styles.progress}>
            <div style={{ width: "82%" }}></div>
          </div>

        </div>

        <div className={styles.eventCard}>

          <div>
            <h4>🎭 Theatre Night</h4>
            <p>Friday • 19:00</p>
          </div>

          <strong>65 Left</strong>

          <div className={styles.progress}>
            <div style={{ width: "65%" }}></div>
          </div>

        </div>

      </div>

      </div>

      <div className={styles.tableCard}>

        <div className={styles.tableHeader}>
          <div>
            <h3>Recent Orders</h3>
            <p>Latest ticket purchases</p>
          </div>

          <button>View All</button>
        </div>

        <table className={styles.table}>

          <thead>
            <tr>
              <th>Customer</th>
              <th>Event</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>

            <tr>

              <td>

                <div className={styles.customer}>

                  <div className={styles.avatar}>A</div>

                  <div>
                    <strong>Aysun</strong>
                    <span>aysun@gmail.com</span>
                  </div>

                </div>

              </td>

              <td>Rock Festival</td>

              <td>
                <span className={styles.success}>Paid</span>
              </td>

              <td className={styles.price}>$120</td>

            </tr>

            <tr>

              <td>

                <div className={styles.customer}>

                  <div className={styles.avatar}>F</div>

                  <div>
                    <strong>Fatime</strong>
                    <span>fatime@gmail.com</span>
                  </div>

                </div>

              </td>

              <td>Football Match</td>

              <td>
                <span className={styles.pending}>Pending</span>
              </td>

              <td className={styles.price}>$80</td>

            </tr>

            <tr>

              <td>

                <div className={styles.customer}>

                  <div className={styles.avatar}>M</div>

                  <div>
                    <strong>Murad</strong>
                    <span>murad@gmail.com</span>
                  </div>

                </div>

              </td>

              <td>Jazz Night</td>

              <td>
                <span className={styles.success}>Paid</span>
              </td>

              <td className={styles.price}>$95</td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}