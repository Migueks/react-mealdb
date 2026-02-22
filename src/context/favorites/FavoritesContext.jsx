import useLocalStorageState from "../../hooks/useLocalStorageState";
import { createContext, useMemo } from "react";

export const FavoritesContext = createContext(null);

const LS_KEY = "favorite_meals";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorageState(LS_KEY, []);

  const isFavorite = (idMeal) => {
    return favorites.some((m) => m.idMeal === idMeal);
  };

  const toggleFavorite = (meal) => {
    if (!meal?.idMeal) return;

    setFavorites((prev) => {
      const exists = prev.some((m) => m.idMeal === meal.idMeal);
      if (exists) return prev.filter((m) => m.idMeal !== meal.idMeal);

      const clean = {
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      };

      return [clean, ...prev];
    });
  };

  const clearFavorites = () => setFavorites([]);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, clearFavorites }),
    [favorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
