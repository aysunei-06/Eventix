import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";

import styles from "./AdminLayout.module.css";

import "../styles/variables.css";
import "../styles/admin.css";
import "../styles/table.css";
import "../styles/buttons.css";
import "../styles/form.css";
import "../styles/modal.css";
import "../styles/badge.css";
import "../styles/animation.css";

export default function AdminLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.content}>

          <Topbar />

          <main className={styles.main}>

              <div className={styles.page}>
                  <Outlet />
              </div>

          </main>

      </div>
    </div>
  );
}