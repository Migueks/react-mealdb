import { useContext } from "react";
import { FavoritesContext } from "../context/favorites/FavoritesContext";

export default function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error("useFavorites debe usarse dentro de <FavoritesProvider>.");
  return ctx;
}
