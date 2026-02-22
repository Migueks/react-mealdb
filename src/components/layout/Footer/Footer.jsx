import { NavLink } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <img src="/image/logo.webp" alt="Logo FoodieLand" />
        <p>Tu camino a la vida sana</p>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <NavLink to="/" className={styles.link}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/favoritos" className={styles.link}>
              Favoritos
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacto" className={styles.link}>
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className={styles.copyright}>
        <p>&copy; {currentYear} Foodiet. Creado por Migueks</p>
      </div>

      <ul className={styles.socialList}>
        <li>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <img src="/svg/facebook.svg" alt="Facebook" />
          </a>
        </li>
        <li>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <img src="/svg/twitter.svg" alt="Twitter" />
          </a>
        </li>
        <li>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <img src="/svg/instagram.svg" alt="Instagram" />
          </a>
        </li>
      </ul>
    </footer>
  );
}
