import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { DarkModeContext } from "./DarkModeContext";
import styles from "./Header.module.css";

function Header() {
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);
  const location = useLocation(); // to highlight active link

  return (
    <header className={styles.header}>
      {/* Left side: Logo / Project Name */}
      <div className={styles.logo}>React Proj</div>

      {/* Right side: Nav + Dark Mode */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <Link
              to="/"
              className={`${styles.navItem} ${
                location.pathname === "/" ? styles.active : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/incidents"
              className={`${styles.navItem} ${
                location.pathname === "/incidents" ? styles.active : ""
              }`}
            >
              Incidents
            </Link>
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
