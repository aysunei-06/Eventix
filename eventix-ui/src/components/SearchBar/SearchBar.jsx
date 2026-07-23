import styles from "./SearchBar.module.css";

export default function SearchBar() {
  return (
    <section className={styles.wrapper}>
      <div className={`container ${styles.searchBox}`}>

        <input
          type="text"
          placeholder="🔍 Search events..."
        />

        <select>
          <option>All Categories</option>
          <option>Concert</option>
          <option>Theatre</option>
          <option>Sport</option>
          <option>Comedy</option>
          <option>Festival</option>
        </select>

        <select>
          <option>All Venues</option>
          <option>Baku Crystal Hall</option>
          <option>Olympic Stadium</option>
          <option>State Theatre</option>
        </select>

        <button>Search</button>

      </div>
    </section>
  );
}