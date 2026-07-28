import { Search, Plus, UserCircle2 } from "lucide-react";
import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.search}>
        <Search size={18} />
        <input
          type="text"
          placeholder="Search events, users..."
        />
      </div>

      <div className={styles.right}>
        <button className={styles.createBtn}>
          <Plus size={18} />
          Create Event
        </button>

        <div className={styles.profile}>
          <UserCircle2 size={44} />

          <div>
            <h4>Admin</h4>
            <span>Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}