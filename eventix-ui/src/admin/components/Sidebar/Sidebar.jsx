import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  FolderOpen,
  Building2,
  Armchair,
  Users,
  Ticket,
  ShoppingCart,
  Star,
  LogOut,
} from "lucide-react";

import styles from "./Sidebar.module.css";

const menus = [
  { title: "Dashboard", path: "/admin", icon: <LayoutDashboard size={20} /> },
  { title: "Events", path: "/admin/events", icon: <CalendarDays size={20} /> },
  { title: "Categories", path: "/admin/categories", icon: <FolderOpen size={20} /> },
  { title: "Venues", path: "/admin/venues", icon: <Building2 size={20} /> },
  { title: "Halls", path: "/admin/halls", icon: <Armchair size={20} /> },
  { title: "Organizers", path: "/admin/organizers", icon: <Users size={20} /> },
  { title: "Ticket Types", path: "/admin/ticket-types", icon: <Ticket size={20} /> },
  { title: "Orders", path: "/admin/orders", icon: <ShoppingCart size={20} /> },
  { title: "Reviews", path: "/admin/reviews", icon: <Star size={20} /> },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span>E</span>
        <div>
            <h2>Eventix</h2>
            <small>Admin Panel</small>
        </div>
      </div>     

      <nav className={styles.menu}>
        {menus.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? `${styles.link} ${styles.active}`
                : styles.link
            }
          >
            {item.icon}
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <button className={styles.logout}>
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}