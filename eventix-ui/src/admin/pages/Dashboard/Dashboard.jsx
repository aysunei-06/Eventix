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
          color="#7C3AED"
        />

        <StatCard
          title="Events"
          value="124"
          icon={<CalendarDays />}
          color="#2563EB"
        />

        <StatCard
          title="Users"
          value="1,250"
          icon={<Users />}
          color="#10B981"
        />

        <StatCard
          title="Orders"
          value="356"
          icon={<ShoppingCart />}
          color="#F59E0B"
        />
      </div>

      <div className={styles.grid}>

        <div className={styles.bigCard}>
          <h3>Revenue Overview</h3>

          <RevenueChart />
        </div>

        <div className={styles.smallCard}>
          <h3>Upcoming Events</h3>

          <div className={styles.event}>
            🎤 Rock Festival
            <span>Today</span>
          </div>

          <div className={styles.event}>
            ⚽ Football Match
            <span>Tomorrow</span>
          </div>

          <div className={styles.event}>
            🎭 Theatre Night
            <span>Friday</span>
          </div>

          <div className={styles.event}>
            🎼 Symphony
            <span>Saturday</span>
          </div>
        </div>

      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <h3>Recent Orders</h3>

          <button>View All</button>
        </div>

        <table>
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
              <td>Aysun</td>
              <td>Rock Festival</td>
              <td><span className={styles.success}>Paid</span></td>
              <td>$120</td>
            </tr>

            <tr>
              <td>Ali</td>
              <td>Football Match</td>
              <td><span className={styles.pending}>Pending</span></td>
              <td>$80</td>
            </tr>

            <tr>
              <td>Fatime</td>
              <td>Jazz Night</td>
              <td><span className={styles.success}>Paid</span></td>
              <td>$95</td>
            </tr>

          </tbody>
        </table>
      </div>

    </div>
  );
}