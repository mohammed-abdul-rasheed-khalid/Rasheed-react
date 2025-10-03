import { useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";
import styles from "./Header.module.css";

function Header({ setView }) {
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>React Proj</div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li
            className={styles.navItem}
            onClick={() => setView("welcome")}
          >
            Home
          </li>
          <li
            className={styles.navItem}
            onClick={() => setView("incidents")}
          >
            Incidents
          </li>
          <li>
            <button onClick={toggleDarkMode} className={styles.darkModeBtn}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
