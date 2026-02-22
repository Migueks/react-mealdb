import styles from "./MealGrid.module.css";
import MealCard from "../MealCard/MealCard";

export default function MealGrid({ meals }) {
  if (!meals || meals.length === 0) {
    return <p className={styles.empty}>No hay recetas para mostrar.</p>;
  }

  return (
    <div className={styles.grid}>
      {meals.map((meal) => {
        return <MealCard key={meal.idMeal} meal={meal} />;
      })}
    </div>
  );
}
