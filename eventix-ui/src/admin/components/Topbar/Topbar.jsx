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
        <div className={styles.profile}>
          <div className={styles.avatar}>
            A
          </div>

          <div>
            <h4>Admin</h4>
            <span>Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}