import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((v) => !v);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={styles.header}>
      <NavLink to="/" onClick={closeMenu}>
        <img
          src="/image/logo.webp"
          alt="Logo Foodiet"
          className={styles.image}
        />
      </NavLink>
      <div
        className={`${styles.hamburger} ${isOpen ? styles.hamburgerActive : ""}`}
        onClick={toggleMenu}
      >
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </div>
      <div className={`${styles.menuWrapper} ${isOpen ? styles.menuOpen : ""}`}>
        <nav className={styles.nav}>
          <ul className={styles.list}>
            <li>
              <NavLink
                to="/"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? styles.linkActive : styles.link
                }
                end
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/favoritos"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? styles.linkActive : styles.link
                }
              >
                Favoritos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacto"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? styles.linkActive : styles.link
                }
              >
                Contacto
              </NavLink>
            </li>
          </ul>
        </nav>

        <ul className={styles.svg}>
          <li>
            <a href="#">
              <img src="/svg/facebook.svg" alt="Facebook" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src="/svg/twitter.svg" alt="Twitter" />
            </a>
          </li>
          <li>
            <a href="#">
              <img src="/svg/instagram.svg" alt="Instagram" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
