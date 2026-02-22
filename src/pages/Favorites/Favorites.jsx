import styles from "./Favorites.module.css";
import MealGrid from "../../components/meals/MealGrid/MealGrid";
import useFavorites from "../../hooks/useFavorites";

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <section className={styles.wrap}>
      <div className={styles.head}>
        <h1 className={styles.title}>Favoritos</h1>

        <div className={styles.actions}>
          <p className={styles.count}>{favorites.length} guardadas</p>

          <button
            type="button"
            className={styles.clearBtn}
            onClick={clearFavorites}
            disabled={favorites.length === 0}
          >
            Vaciar
          </button>
        </div>
      </div>

      <MealGrid meals={favorites} />
    </section>
  );
}
