import { Link } from "react-router-dom";
import styles from "./MealCard.module.css";
import useFavorites from "../../../hooks/useFavorites";

export default function MealCard({ meal }) {
  if (!meal) return null;

  const id = meal.idMeal;
  const title = meal.strMeal;
  const thumb = meal.strMealThumb;

  const randomTime = [10, 15, 20, 30, 45, 60];
  const timeIndex = parseInt(id, 10) % randomTime.length;
  const time = randomTime[timeIndex];

  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(id);

  function toggleFav(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(meal);
  }

  return (
    <Link to={`/receta/${id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <button
          type="button"
          className={styles.favBtn}
          onClick={toggleFav}
          aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          <img
            src={isFav ? "/svg/favoritos-con.svg" : "/svg/favoritos-sin.svg"}
            alt=""
            className={styles.favIcon}
          />
        </button>
        <img src={thumb} alt={title} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.hour}>{time} 🕛</p>
      </div>
    </Link>
  );
}
